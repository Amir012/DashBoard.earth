/**
 * @param n
 * @returns string
 */
const numToWords = (n: number|string|undefined): string => {
  const a = [
    '', 'one', 'two', 'three', 'four',
    'five', 'six', 'seven', 'eight', 'nine',
    'ten', 'eleven', 'twelve', 'thirteen', 'fourteen',
    'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'
  ];
  const b = [
    '', '', 'twenty', 'thirty', 'forty',
    'fifty', 'sixty', 'seventy', 'eighty', 'ninety'
  ];
  const g = [
    '', 'thousand', 'million', 'billion', 'trillion', 'quadrillion',
    'quintillion', 'sextillion', 'septillion', 'octillion', 'nonillion'
  ];
  const makeGroup = ([ones,tens,huns]: any) => {
    return [
      num(huns) === 0 ? '' : a[huns] + ' hundred ',
      num(ones) === 0 ? b[tens] : b[tens] && b[tens] + '-' || '',
      a[tens+ones] || a[ones]
    ].join('');
  };
  const thousand = (group: any, i: any) => group === '' ? group : `${group} ${g[i]}`;
  if (typeof n === 'number') {
    return numToWords(String(n));
  }
  if (n === '0') {
    return 'zero';
  }
  return comp (chunk(3)) (reverse) (arr(n))
    .map(makeGroup)
    .map(thousand)
    .filter(comp(not)(isEmpty))
    .reverse()
    .join(' ')
    .trim();
};

export default numToWords;

// helpers
const arr = (x: any) => Array.from(x);
const num = (x: any) => Number(x) || 0;
const str = (x: any) => String(x);
const isEmpty = (xs: any) => xs.length === 0;
const take = (n: any) => (xs: any) => xs.slice(0,n);
const drop = (n: any) => (xs: any) => xs.slice(n);
const reverse = (xs: any) => xs.slice(0).reverse();
const comp = (f: any) => (g: any) => (x: any) => f (g (x));
const not = (x: any) => !x;
const chunk = (n: any) => (xs: any): any => {
  return isEmpty(xs)
    ? []
    : [take(n)(xs), ...chunk (n) (drop (n) (xs))];
};