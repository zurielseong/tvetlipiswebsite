import { CONTACT } from './site'

// Mesej WhatsApp ikut halaman yang sedang dibaca.
export function waFor(pathname = '/') {
  if (pathname.startsWith('/ppt')) return CONTACT.waPPT
  if (pathname.startsWith('/program')) return CONTACT.waFullTime
  return CONTACT.waGeneral
}
