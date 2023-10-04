export const stringToColor = (string: string) => {
  const newString: string = `${string}AA`;
  let hash = 0;
  let i;
  /* eslint-disable no-bitwise */
  for (i = 0; i < newString.length; i += 1) {
    hash = newString.charCodeAt(i) + ((hash << 5) - hash);
  }
  let color = "#";
  for (i = 0; i < 3; i += 1) {
    const value = (hash >> (i * 8)) & 0xff;
    color += `00${value.toString(16)}`.substr(-2);
  }
  /* eslint-enable no-bitwise */
  return color;
};
