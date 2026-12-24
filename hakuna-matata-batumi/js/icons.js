const s = (d, x = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${x}>${d}</svg>`
export const ICON = {
  scissors: s('<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.500 7.700 20 18M8.500 16.300 20 6"/>'),
  comb: s('<path d="M4 6h16v5H4zM6 11v7M10 11v7M14 11v7M18 11v7"/>'),
  drop: s('<path d="M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11Z"/>'),
  shield: s('<path d="M12 3 5 6v5c0 5 3 8 7 10 4-2 7-5 7-10V6l-7-3ZM9 12l2 2 4-4"/>'),
  bubbles: s('<circle cx="9" cy="14" r="5.500"/><circle cx="17" cy="7" r="3.500"/><circle cx="18.500" cy="16.500" r="1.800"/>'),
  paw: s('<path d="M12 12c-3 0-5.500 2.600-5.500 5 0 1.700 1.300 2.500 2.800 2.500 1 0 1.700-.5 2.700-.5s1.700.5 2.700.5c1.500 0 2.800-.8 2.800-2.500 0-2.400-2.500-5-5.500-5Z"/><circle cx="5" cy="11" r="1.600"/><circle cx="9.500" cy="6.500" r="1.800"/><circle cx="14.500" cy="6.500" r="1.800"/><circle cx="19" cy="11" r="1.600"/>'),
  check: s('<path d="m5 12.500 4.500 4.500L19 7.500"/>'), back: s('<path d="m15 5-7 7 7 7"/>'), x: s('<path d="m6 6 12 12M18 6 6 18"/>'), find: s('<circle cx="11" cy="11" r="6.500"/><path d="m16 16 4.500 4.500"/>'), pin: s('<path d="M12 21c4-4.500 7-7.700 7-11a7 7 0 0 0-14 0c0 3.300 3 6.500 7 11Z"/><circle cx="12" cy="10" r="2.500"/>'),
}
