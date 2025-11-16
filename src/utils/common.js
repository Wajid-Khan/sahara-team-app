// Function to convert empty strings to null recursively
export function convertEmptyStringsToNull(obj) {
  if (obj && typeof obj === 'object') {
    if (Array.isArray(obj)) {
      return obj.map(convertEmptyStringsToNull);
    } else {
      for (const key in obj) {
        if (obj[key] === '') {
          obj[key] = null;
        } else if (typeof obj[key] === 'object') {
          obj[key] = convertEmptyStringsToNull(obj[key]);
        }
      }
    }
  }
  return obj;
}
