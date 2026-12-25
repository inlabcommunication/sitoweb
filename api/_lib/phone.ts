/** Numero di telefono valido (9-15 cifre, italiano o internazionale), ripulito; "" se non valido. */
export const cleanPhone = (v: string): string => {
  const t = v.replace(/[^\d+]/g, "").replace(/^00/, "+");
  const digits = t.replace(/\D/g, "");
  return /^(\+|0|3)/.test(t) && digits.length >= 9 && digits.length <= 15 && !t.slice(1).includes("+") ? t : "";
};
