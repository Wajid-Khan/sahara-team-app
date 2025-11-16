// utils/numberFormat.js
export const formatNumber = value => {
  if (value == null || isNaN(value)) return '0.00';
  return new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number(value));
};
