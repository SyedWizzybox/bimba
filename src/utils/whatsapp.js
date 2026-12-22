const digits = (import.meta.env.VITE_WHATSAPP_NUMBER || "").replace(/\D/g, "");
const number = digits.length === 10 ? `91${digits}` : digits;

export const whatsappUrl = number ? `https://wa.me/${number}` : null;
