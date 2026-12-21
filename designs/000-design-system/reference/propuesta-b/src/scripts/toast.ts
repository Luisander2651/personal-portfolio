const EVENT = 'portfolio:toast';

/** Muestra un aviso breve en la parte inferior de la pantalla. */
export function toast(message: string): void {
  window.dispatchEvent(new CustomEvent<string>(EVENT, { detail: message }));
}

export function onToast(handler: (message: string) => void): void {
  window.addEventListener(EVENT, (event) => handler((event as CustomEvent<string>).detail));
}

/** Copia el correo y avisa; si el navegador lo impide, muestra el correo para copiarlo a mano. */
export async function copyEmail(email: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(email);
    toast('Correo copiado');
    return true;
  } catch {
    toast(`Copia el correo: ${email}`);
    return false;
  }
}

export const prefersReducedMotion = (): boolean => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
