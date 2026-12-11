export const withCommas = (n: number): string =>
  String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');

/** "Rs. 2,500" */
export const formatRupees = (n: number): string => `Rs. ${withCommas(n)}`;

/** Returns e.g. "Rs. 2,000 - 4,000", or null when there are no numbers. */
export const formatBudget = (text: string): string | null => {
  const numbers = (text.match(/\d[\d,]*/g) ?? [])
    .map(n => parseInt(n.replace(/,/g, ''), 10))
    .filter(n => !Number.isNaN(n));

  if (numbers.length === 0) {
    return null;
  }
  if (numbers.length === 1) {
    return `Rs. ${withCommas(numbers[0])}`;
  }
  return `Rs. ${withCommas(numbers[0])} - ${withCommas(numbers[1])}`;
};