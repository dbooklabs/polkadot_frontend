export function truncateAddressMiddle(str: string | null, startLength = 8, endLength = 9): string {
  if (!str) return '';
  if (str.length <= startLength + endLength) return str;
  
  const start = str.slice(0, startLength);
  const end = str.slice(-endLength);
  return `${start}...${end}`;
}