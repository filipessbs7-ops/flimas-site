// Dados de contato da FLIMAS — usados em todo o site (Header, Hero, Contact, Footer).
// Edite este arquivo único caso precise mudar número/e-mail/domínio.

export const WHATSAPP_NUMBER = '5511913411470';
export const EMAIL = 'seflima.ia@gmail.com';
export const SITE_URL = 'https://flimas.com.br';

const DEFAULT_WA_MESSAGE =
  'Olá, FLIMAS! Vim pelo site e gostaria de solicitar um diagnóstico gratuito da minha operação.';

export function whatsappUrl(message: string = DEFAULT_WA_MESSAGE): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function emailMailto(subject = 'Diagnóstico FLIMAS', body = ''): string {
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  const qs = params.toString();
  return `mailto:${EMAIL}${qs ? `?${qs}` : ''}`;
}
