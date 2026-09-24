import { appState } from '../../utils/state.js';
import { getEl, parseSafe } from '../../utils/helpers.js';

/**
 * Motor fiscal principal para Italia (RAL -> INPS -> IRPEF -> Addizionali -> Netto)
 */
export function calculateItalyTaxScale(taxable) {
    if (taxable <= 28000) return taxable * 0.23;
    if (taxable <= 50000) return 6440 + (taxable - 28000) * 0.35;
    return 14140 + (taxable - 50000) * 0.43;
}

export function performItalyCalculations(ral, mensilita = 13, sector = 'privato') {
    if (mensilita <= 0) mensilita = 13;

    // 1. INPS Contributi Previdenziali (Sector Privato ~9.19%, Pubblico ~8.80%)
    const inpsRate = sector === 'pubblico' ? 0.088 : 0.0919;
    const totalINPS = ral * inpsRate;

    // 2. Base Imponibile IRPEF
    const taxableIncome = Math.max(0, ral - totalINPS);

    // 3. IRPEF Lorda (Tramos 2025/2026)
    const irpfLorda = calculateItalyTaxScale(taxableIncome);

    // 4. Detrazione da Lavoro Dipendente (Tax Credit simplificado)
    let detrazione = 0;
    if (ral <= 15000) {
        detrazione = 1880;
    } else if (ral <= 28000) {
        detrazione = 1910 + 1190 * ((28000 - ral) / 13000);
    } else if (ral <= 50000) {
        detrazione = 1910 * ((50000 - ral) / 22000);
    }
    detrazione = Math.max(0, detrazione);

    const irpfNeta = Math.max(0, irpfLorda - detrazione);

    // 5. Addizionali Regionali e Comunali (Estimado ~2.5% total)
    const addizionali = ral * 0.025;

    // 6. Total Imposte (IRPEF + Addizionali)
    const totalImposte = irpfNeta + addizionali;

    // 7. Netto Annuo e Netto in Busta Mensile
    const netAnnual = Math.max(0, ral - totalINPS - totalImposte);
    const netMonthly = netAnnual / mensilita;

    const irpfPerc = (totalImposte / ral) * 100;

    return {
        ral,
        totalINPS,
        totalImposte,
        irpfPerc,
        netAnnual,
        netMonthly,
        mensilita
    };
}
