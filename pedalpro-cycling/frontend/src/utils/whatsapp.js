import site from '../data/site';

export function waLink(message, phone = site.business.whatsapp) {
  const clean = String(phone).replace(/\D/g, '');
  return `https://wa.me/${clean}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
}

export function rentalMessage({ name, cycle, quantity, hours, date, time, total }) {
  let m = `Hi PedalPro Cycling, I would like to enquire about renting:\n`;
  m += `• Cycle: ${cycle}\n• Quantity: ${quantity}\n• Duration: ${hours} hour(s)\n`;
  if (date) m += `• Date: ${date}\n`;
  if (time) m += `• Time: ${time}\n`;
  m += `• Estimated Total: ₹${total}\n`;
  if (name) m += `• Name: ${name}\n`;
  return m + `\nPlease confirm availability.`;
}

export const isValidPhone = (p) => /^[6-9]\d{9}$/.test(String(p).replace(/\D/g, '').slice(-10));

export function saveEnquiry(payload) {
  const base = import.meta.env.VITE_API_BASE_URL || '/api';
  // fire-and-forget: never block the WhatsApp redirect
  try {
    fetch(`${base}/enquiries`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload), keepalive: true }).catch(() => {});
  } catch { /* ignore */ }
}
