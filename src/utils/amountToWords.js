// utils/amountToWords.js
export const amountToWords = amount => {
  if (isNaN(amount)) return '';

  const singleDigits = [
    '',
    'One',
    'Two',
    'Three',
    'Four',
    'Five',
    'Six',
    'Seven',
    'Eight',
    'Nine',
  ];
  const twoDigits = [
    '',
    'Ten',
    'Eleven',
    'Twelve',
    'Thirteen',
    'Fourteen',
    'Fifteen',
    'Sixteen',
    'Seventeen',
    'Eighteen',
    'Nineteen',
  ];
  const tensMultiple = [
    '',
    '',
    'Twenty',
    'Thirty',
    'Forty',
    'Fifty',
    'Sixty',
    'Seventy',
    'Eighty',
    'Ninety',
  ];
  const units = ['', 'Thousand', 'Lakh', 'Crore'];

  const numToWords = n => {
    let str = '';
    if (n > 19) {
      str +=
        tensMultiple[Math.floor(n / 10)] +
        (n % 10 !== 0 ? ' ' + singleDigits[n % 10] : '');
    } else if (n > 0) {
      str += twoDigits[n];
    }
    return str.trim();
  };

  const convert = num => {
    if (num === 0) return 'Zero';
    let result = '';
    let unitIndex = 0;

    while (num > 0) {
      let chunk = 0;
      if (unitIndex === 0) {
        chunk = num % 1000;
        num = Math.floor(num / 1000);
      } else {
        chunk = num % 100;
        num = Math.floor(num / 100);
      }

      if (chunk) {
        let chunkWords = '';
        if (chunk > 99) {
          chunkWords += singleDigits[Math.floor(chunk / 100)] + ' Hundred ';
          chunk = chunk % 100;
        }
        if (chunk > 0) {
          chunkWords += numToWords(chunk);
        }
        result = chunkWords + ' ' + units[unitIndex] + ' ' + result;
      }
      unitIndex++;
    }

    return result.trim();
  };

  const [rupees, paise] = amount.toString().split('.');

  let words = convert(parseInt(rupees, 10));
  words += ' Rupees';
  if (paise) {
    const paiseWords = convert(parseInt(paise.padEnd(2, '0').slice(0, 2), 10));
    if (paiseWords) {
      words += ' and ' + paiseWords + ' Paise';
    }
  }
  return words + ' Only';
};
