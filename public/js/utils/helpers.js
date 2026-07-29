import { i18n } from '../i18n/i18n.js';
import { appState } from './state.js';

/**
 * Módulo de Utilidades Técnicas y Validaciones.
 * V7 - RESTAURACIÓN TOTAL Y BLINDAJE MÓVIL
 */

export function getEl(id) {
    return document.getElementById(id);
}

export function parseSafe(id) {
    const el = getEl(id);
    if (!el || !el.value) return 0;
    let val = el.value.toString().trim();
    if (val.includes(',') && val.includes('.')) {
        if (val.lastIndexOf('.') < val.lastIndexOf(',')) {
            val = val.replace(/\./g, '').replace(',', '.');
        } else {
            val = val.replace(/,/g, '');
        }
    } else if (val.includes(',')) {
        val = val.replace(',', '.');
    }
    return parseFloat(val) || 0;
}

export function validateForm() {
    let isValid = true;
    const errors = [];
    const lang = i18n[appState.language];
    if (!lang) return true;

    document.querySelectorAll('.input-error').forEach(el => el.classList.remove('input-error'));
    document.querySelectorAll('.error-label').forEach(el => el.remove());
    document.querySelectorAll('.group-error').forEach(el => el.classList.remove('group-error'));

    const markError = (id, msg) => {
        const el = getEl(id);
        if (!el) return;
        el.classList.add('input-error');
        const parent = el.closest('.input-group') || el.parentNode;
        const label = document.createElement('div');
        label.className = 'error-label';
        label.innerHTML = `<span>⚠</span> ${msg}`;
        parent.appendChild(label);
        if (errors.length === 0) errors.push(el);
        isValid = false;
    };

    const markGroupError = (groupId, msg) => {
        const group = getEl(groupId);
        if (!group) return;
        group.classList.add('group-error');
        const label = document.createElement('div');
        label.className = 'error-label';
        label.innerHTML = `<span>⚠</span> ${msg}`;
        group.parentNode.insertBefore(label, group.nextSibling);
        if (errors.length === 0) errors.push(group);
        isValid = false;
    };

    const c = appState.country;
    const m = appState.mode;

    if (!c) { markGroupError('btn-spain', lang.errors?.select_country || "Selecciona un país"); return false; }
    if (!m) { markGroupError('btn-mode-annual', lang.errors?.select_mode || "Selecciona un modo"); return false; }

    if (c === 'spain') {
        if (m === 'annual' && parseSafe('sp-annual-gross') <= 0) markError('sp-annual-gross', lang.errors?.annual_req || "Sueldo anual requerido");
        if (m === 'monthly' && parseSafe('sp-monthly-gross') <= 0) markError('sp-monthly-gross', lang.errors?.monthly_req || "Sueldo mensual requerido");
        if (m === 'hourly') {
            if (parseSafe('sp-hourly-price') <= 0) markError('sp-hourly-price', lang.errors?.hourly_price_req || "Precio hora requerido");
            if (parseSafe('sp-hourly-hours') <= 0) markError('sp-hourly-hours', lang.errors?.hourly_hours_req || "Horas requeridas");
        }
        if (m === 'inverse' && parseSafe('sp-inverse-net') <= 0) markError('sp-inverse-net', lang.errors?.target_net_req || "Neto objetivo requerido");
        if (m === 'dismissal') {
            if (parseSafe('sp-dismissal-salary') <= 0) markError('sp-dismissal-salary', lang.errors?.salary_req || "Salario requerido");
            if (parseSafe('sp-dismissal-years') <= 0) markError('sp-dismissal-years', lang.errors?.years_req || "Años requeridos");
        }
        if (appState.spToggles.pagas === 0) markGroupError('sp-pagas-tot-' + (m === 'dismissal' ? 'annual' : m), lang.errors?.pagas_req || "Selecciona número de pagas");
        if (!appState.spToggles.contrato) markGroupError('btn-cont-indef', lang.errors?.contract_req || "Selecciona tipo contrato");
    } else {
        if (m === 'annual' && parseSafe('uk-annual-gross') <= 0) markError('uk-annual-gross', lang.errors?.annual_req || "Annual salary required");
        if (m === 'monthly' && parseSafe('uk-monthly-gross') <= 0) markError('uk-monthly-gross', lang.errors?.monthly_req || "Monthly salary required");
        if (m === 'hourly') {
            if (parseSafe('uk-hourly-rate') <= 0) markError('uk-hourly-rate', lang.errors?.hourly_price_req || "Hourly rate required");
            if (parseSafe('uk-hourly-hours') <= 0) markError('uk-hourly-hours', lang.errors?.hourly_hours_req || "Hours required");
        }
        if (m === 'inverse' && parseSafe('uk-inverse-net') <= 0) markError('uk-inverse-net', lang.errors?.target_net_req || "Target net required");
        if (m === 'ir35' && parseSafe('uk-ir35-rate') <= 0) markError('uk-ir35-rate', lang.errors?.target_net_req || "Assignment rate required");

        if (m === 'hourly' && !appState.ukHourlyFreq) markGroupError('btn-uk-weekly', lang.errors?.uk_hourly_freq || "Select weekly or monthly");
        if (appState.ukPeriods[m] === 0 && m !== 'dismissal' && m !== 'ir35' && m !== 'hourly') markGroupError('uk-pay-periods-label', lang.errors?.uk_periods_req || "Select pay periods");
    }

    if (!isValid && errors.length > 0) errors[0].scrollIntoView({ behavior: 'smooth', block: 'center' });
    return isValid;
}

export function resetToDefaultMode() {
    const btn = document.getElementById('btn-mode-annual');
    if (btn) btn.click();
}

/**
 * ACCIONES DE UI Y MOTOR DINÁMICO
 */

export function toggleHelp(event, id) {
    if (event) event.stopPropagation();
    const el = getEl(id);
    if (!el || !el.textContent || el.textContent.trim() === "") return;
    el.classList.toggle('visible');
}

export function updateEspecieVal(id, val) {
    const e = appState.spToggles.dynamicEspecie.find(x => x.id === id);
    if (e) e.amount = parseFloat(val) || 0;
}

export function updateBonusVal(country, id, key, val) {
    const target = country === 'sp' ? appState.spToggles : appState.ukToggles;
    const b = target.dynamicBonus.find(x => x.id === id);
    if (b) b[key] = (key === 'amount') ? (parseFloat(val) || 0) : val;
}

export function updateOTVal(id, val) {
    const o = appState.spToggles.dynamicOT.find(x => x.id === id);
    if (o) o.amount = parseFloat(val) || 0;
}

export function updateDeductionVal(id, val) {
    const target = appState.country === 'spain' ? appState.spToggles : appState.ukToggles;
    const d = target.dynamicDeductions.find(x => x.id === id);
    if (d) d.amount = parseFloat(val) || 0;
}

export function setSpainPagas(event, val) {
    if (event) {
        const btn = event.target.closest('button');
        if (btn) {
            const parent = btn.parentNode;
            parent.querySelectorAll('button').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        }
    }
    appState.spToggles.pagas = parseInt(val);
    const maxProrrated = appState.spToggles.pagas - 12;
    if (appState.spToggles.pagas_prorrateadas > maxProrrated) {
        appState.spToggles.pagas_prorrateadas = 0;
    }
    if (window.updatePagasUI) window.updatePagasUI();
}

export function setSpainProrrateadas(val) {
    appState.spToggles.pagas_prorrateadas = parseInt(val);
    if (window.updatePagasUI) window.updatePagasUI();
}

export function setSpainToggle(event, key, val) {
    appState.spToggles[key] = val;
    if (event) {
        const btn = event.target.closest('button');
        if (btn) {
            const parent = btn.parentNode;
            parent.querySelectorAll('button').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        }
    }
    if (key === 'contrato') {
        const rateInput = getEl('sp-rate-unemployment');
        if (rateInput) rateInput.value = (val === 'temp') ? '1.60' : '1.55';
        getEl('wrapper-sp-meses-trabajo')?.classList.toggle('hidden', val !== 'temp');
    }
}

export function setUKToggle(event, key, val) {
    appState.ukToggles[key] = val;
    if (event) {
        const btn = event.target.closest('button');
        if (btn) {
            const parent = btn.parentNode;
            parent.querySelectorAll('button').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        }
    }
    if (key === 'ir35-type') {
        const inside = getEl('wrapper-uk-inside-only');
        const outside = getEl('wrapper-uk-outside-only');
        if (inside) inside.classList.toggle('hidden', val !== 'inside');
        if (outside) outside.classList.toggle('hidden', val !== 'outside');
    }
}

export function setUKPeriods(event, mode, val) {
    appState.ukPeriods[mode] = val;
    if (event) {
        const btn = event.target.closest('button');
        if (btn) {
            const parent = btn.parentNode;
            parent.querySelectorAll('button').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        }
    }
}

export function setHourlyType(event, country, type) {
    if (country === 'uk') {
        appState.ukHourlyFreq = type;
        if (event) {
            const btn = event.target.closest('button');
            if (btn) {
                btn.parentNode.querySelectorAll('button').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            }
        }
        const config = getEl('uk-hourly-monthly-config');
        if (config) config.style.display = type === 'monthly' ? 'block' : 'none';
        if (window.updateUITranslations) window.updateUITranslations();
    }
}

export function syncUKHoliday(checked) {
    appState.ukToggles['holiday-prorated'] = checked;
    ['ann', 'mon', 'hou', 'inv', 'ir35'].forEach(s => {
        const el = getEl(`uk-holiday-prorated-${s}`);
        if (el) el.checked = checked;
    });
}

export function resetAllFields(country) {
    const isES = appState.language === 'es';
    const msg = isES ? '¿Limpiar todos los datos?' : 'Clear all data?';

    if (!confirm(msg)) return;

    console.log("Forcing deep reset...");

    // 1. Vaciado FÍSICO Y BRUTO de todos los campos
    const inputs = document.querySelectorAll('input');
    const selects = document.querySelectorAll('select');

    inputs.forEach(input => {
        if (input.type === 'checkbox') input.checked = false;
        else if (input.type === 'number' || input.type === 'text' || input.type === 'email') {
            input.value = '';
            // Disparamos evento input para que cualquier listener se entere del cambio
            input.dispatchEvent(new Event('input', { bubbles: true }));
        }
    });

    selects.forEach(select => {
        select.selectedIndex = 0;
        select.dispatchEvent(new Event('change', { bubbles: true }));
    });

    // 2. Limpiar el estado interno de bonus y deducciones
    appState.spToggles.dynamicBonus = [];
    appState.spToggles.dynamicEspecie = [];
    appState.spToggles.dynamicOT = [];
    appState.spToggles.dynamicDeductions = [];

    appState.ukToggles.dynamicBonus = [];
    appState.ukToggles.dynamicDeductions = [];

    // 3. Navegación Limpia con Cache-Busting (Evita que el navegador restaure números)
    const cleanURL = window.location.origin + window.location.pathname + '?reset=' + Date.now();
    window.location.replace(cleanURL);
}
window.resetAllFields = resetAllFields;

export function toggleSeniority2012(val) {
    const wrapper = getEl('wrapper-seniority-2012');
    if (wrapper) wrapper.classList.toggle('hidden', val !== 'unfair');
}

export function toggleRatesConfig() {
    const el = getEl('sp-rates-config');
    if (el) el.classList.toggle('hidden');
}

export function toggleBasesConfig() {
    const el = getEl('sp-bases-config');
    if (el) el.classList.toggle('hidden');
}

/**
 * LÓGICA DINÁMICA (Añadir/Quitar/Pintar)
 */

export function addExtraItem(country, type, suffix) {
    const target = country === 'sp' ? appState.spToggles : appState.ukToggles;
    if (type === 'bonus') {
        const id = Date.now();
        target.dynamicBonus.push({ id, amount: 0, irpf: true, ss: true, unemployment: true });
    } else if (type === 'especie') {
        const id = Date.now();
        appState.spToggles.dynamicEspecie.push({ id, amount: 0 });
    } else if (type === 'ot') {
        if (country === 'sp') {
            const id = Date.now();
            appState.spToggles.dynamicOT.push({ id, amount: 0, suffix });
        }
    } else if (type === 'deduction') {
        const id = Date.now();
        target.dynamicDeductions.push({ id, amount: 0 });
    }
    renderDynamicLists();
}

export function removeExtraItem(type, id, country = 'sp') {
    const target = country === 'sp' ? appState.spToggles : appState.ukToggles;
    if (type === 'bonus') {
        target.dynamicBonus = target.dynamicBonus.filter(b => b.id !== id);
    } else if (type === 'especie' && country === 'sp') {
        appState.spToggles.dynamicEspecie = appState.spToggles.dynamicEspecie.filter(e => e.id !== id);
    } else if (type === 'deduction') {
        target.dynamicDeductions = target.dynamicDeductions.filter(d => d.id !== id);
    } else if (type === 'ot' && country === 'sp') {
        appState.spToggles.dynamicOT = appState.spToggles.dynamicOT.filter(o => o.id !== id);
    }
    renderDynamicLists();
}

export function renderDynamicLists() {
    // Estilo común para arreglar desbordamiento en móviles
    const flexContainerStyle = "display:flex; gap:10px; margin-top:5px; align-items:center;";
    const inputStyle = "flex:1; padding:10px; min-width:0; width:100%; box-sizing:border-box;";
    const deleteBtnStyle = "width:40px; height:40px; flex-shrink:0; padding:0; display:flex; align-items:center; justify-content:center; font-size:18px;";

    const especieListSp = getEl('sp-especie-dynamic-list');
    if (especieListSp) {
        especieListSp.innerHTML = '';
        appState.spToggles.dynamicEspecie.forEach(e => {
            const div = document.createElement('div');
            div.style = flexContainerStyle;
            div.innerHTML = `
                <input type="number" step="any" class="input-field" style="${inputStyle}" placeholder="Importe especie" value="${e.amount}" onchange="updateEspecieVal(${e.id}, this.value)">
                <button class="btn-danger" style="${deleteBtnStyle}" onclick="removeExtraItem('especie', ${e.id}, 'sp')">×</button>
            `;
            especieListSp.appendChild(div);
        });
    }

    const bonusListSp = getEl('sp-bonus-dynamic-list');
    if (bonusListSp) {
        bonusListSp.innerHTML = '';
        appState.spToggles.dynamicBonus.forEach(b => {
            const div = document.createElement('div');
            div.style = "background: rgba(255,255,255,0.5); padding: 10px; border-radius: 8px; margin-bottom: 10px; border: 1px solid #eee;";
            div.innerHTML = `
                <div style="${flexContainerStyle}">
                    <input type="number" step="any" class="input-field" style="${inputStyle}" placeholder="Importe" value="${b.amount}" onchange="updateBonusVal('sp', ${b.id}, 'amount', this.value)">
                    <button class="btn-danger" style="${deleteBtnStyle}" onclick="removeExtraItem('bonus', ${b.id}, 'sp')">×</button>
                </div>
                <div style="display:flex; flex-wrap:wrap; gap:10px; font-size:11px; margin-top:5px;">
                    <label style="display:flex; align-items:center; gap:5px;"><input type="checkbox" ${b.exento ? 'checked' : ''} onchange="updateBonusVal('sp', ${b.id}, 'exento', this.checked)"> Exento</label>
                    <label style="display:flex; align-items:center; gap:5px;"><input type="checkbox" ${b.irpf && !b.exento ? 'checked' : ''} ${b.exento ? 'disabled' : ''} onchange="updateBonusVal('sp', ${b.id}, 'irpf', this.checked)"> IRPF</label>
                    <label style="display:flex; align-items:center; gap:5px;"><input type="checkbox" ${b.ss && !b.exento ? 'checked' : ''} ${b.exento ? 'disabled' : ''} onchange="updateBonusVal('sp', ${b.id}, 'ss', this.checked)"> SS</label>
                </div>
            `;
            bonusListSp.appendChild(div);
        });
    }

    const bonusListUK = getEl('uk-bonus-dynamic-list');
    if (bonusListUK) {
        bonusListUK.innerHTML = '';
        appState.ukToggles.dynamicBonus.forEach(b => {
            const div = document.createElement('div');
            div.style = "background: rgba(255,255,255,0.5); padding: 10px; border-radius: 8px; margin-bottom: 10px; border: 1px solid #eee;";
            div.innerHTML = `
                <div style="${flexContainerStyle}">
                    <input type="number" step="any" class="input-field" style="${inputStyle}" placeholder="Amount" value="${b.amount}" onchange="updateBonusVal('uk', ${b.id}, 'amount', this.value)">
                    <button class="btn-danger" style="${deleteBtnStyle}" onclick="removeExtraItem('bonus', ${b.id}, 'uk')">×</button>
                </div>
                <div style="display:flex; flex-wrap:wrap; gap:10px; font-size:11px; margin-top:5px;">
                    <label style="display:flex; align-items:center; gap:5px;"><input type="checkbox" ${b.irpf ? 'checked' : ''} onchange="updateBonusVal('uk', ${b.id}, 'irpf', this.checked)"> Tax</label>
                    <label style="display:flex; align-items:center; gap:5px;"><input type="checkbox" ${b.ss ? 'checked' : ''} onchange="updateBonusVal('uk', ${b.id}, 'ss', this.checked)"> NI</label>
                </div>
            `;
            bonusListUK.appendChild(div);
        });
    }

    const suffixes = ['ann', 'mon', 'hou', 'inv'];
    suffixes.forEach(s => {
        const otList = getEl(`sp-extra-ot-list-${s}`);
        if (otList) {
            otList.innerHTML = '';
            appState.spToggles.dynamicOT.filter(o => o.suffix === s).forEach(o => {
                const div = document.createElement('div');
                div.style = flexContainerStyle;
                div.innerHTML = `
                    <input type="number" step="any" class="input-field" style="${inputStyle}" placeholder="Plus extra" value="${o.amount}" onchange="updateOTVal(${o.id}, this.value)">
                    <button class="btn-danger" style="${deleteBtnStyle}" onclick="removeExtraItem('ot', ${o.id}, 'sp')">×</button>
                `;
                otList.appendChild(div);
            });
        }
    });

    ['sp', 'uk'].forEach(country => {
        const listEl = getEl(`${country === 'sp' ? 'sp' : 'uk'}-deductions-dynamic-list`);
        if (listEl) {
            listEl.innerHTML = '';
            const target = country === 'sp' ? appState.spToggles : appState.ukToggles;
            target.dynamicDeductions.forEach(d => {
                const div = document.createElement('div');
                div.style = flexContainerStyle;
                div.innerHTML = `
                    <input type="number" step="any" class="input-field" style="${inputStyle}" placeholder="${country === 'sp' ? 'Importe deducción' : 'Deduction amount'}" value="${d.amount}" onchange="updateDeductionVal(${d.id}, this.value)">
                    <button class="btn-danger" style="${deleteBtnStyle}" onclick="removeExtraItem('deduction', ${d.id}, '${country}')">×</button>
                `;
                listEl.appendChild(div);
            });
        }
    });
}
