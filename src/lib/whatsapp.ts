/** Arma el enlace que abre el chat de WhatsApp con un mensaje ya escrito. */
export function whatsappLink(phone: string, message: string): string {
  const digits = phone.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
