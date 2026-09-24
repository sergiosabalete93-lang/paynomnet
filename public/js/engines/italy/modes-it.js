import { appState } from '../../utils/state.js';
import { i18n } from '../../i18n/i18n.js';
import { parseSafe, getEl } from '../../utils/helpers.js';
import { renderResult, clearResults } from '../../ui/results-renderer.js';
import { performItalyCalculations } from './main-it.js';

/**
 * Controlador de modos de cálculo para Italia.
 */
export function calculateItaly() {
    const lang = i18n[appState.language];
    clearResults();

    let ral = 0;
    const mensilita = parseInt(getEl('it-mensilita')?.value) || 13;
    const sector = getEl('it-sector')?.value || 'privato';

    if (appState.mode === 'annual') {
        ral = parseSafe('it-ral');
    } else if (appState.mode === 'monthly') {
        let mGross = parseSafe('it-ral');
        ral = mGross * mensilita;
    } else {
        ral = parseSafe('it-ral') || 30000;
    }

    const res = performItalyCalculations(ral, mensilita, sector);

    // Renderizar resultados
    renderResult(lang.bruto + " " + lang.anual, ral.toFixed(2) + "€");
    renderResult(lang.ss, "-" + res.totalINPS.toFixed(2) + "€");
    renderResult(lang.irpf + ` (${res.irpfPerc.toFixed(2)}%)`, "-" + res.totalImposte.toFixed(2) + "€");

    // Netto in Busta Mensile
    const resultElement = document.getElementById('net-result-value');
    if (resultElement) {
        resultElement.textContent = res.netMonthly.toFixed(2) + "€";
    }

    const label = getEl('label-net-total');
    if (label) {
        label.textContent = lang.net_result_label || "NETTO IN BUSTA";
    }
}
