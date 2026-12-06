const faDigits = "۰۱۲۳۴۵۶۷۸۹";
const arDigits = "٠١٢٣٤٥٦٧٨٩";

export function toFaDigits(input: string | number) {
  return String(input).replace(/\d/g, (d) => faDigits[Number(d)]);
}

/** Converts Persian/Arabic digits to Latin, used before validating user input */
export function toEnDigits(input: string) {
  return input
    .replace(/[۰-۹]/g, (d) => String(faDigits.indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String(arDigits.indexOf(d)));
}

const priceFormatter = new Intl.NumberFormat("fa-IR");

export function formatPrice(toman: number) {
  return `${priceFormatter.format(toman)} تومان`;
}

export function formatNumber(n: number) {
  return priceFormatter.format(n);
}
