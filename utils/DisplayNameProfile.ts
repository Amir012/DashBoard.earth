export const DisplayNameProfile = (item) => {
  const array = item?.displayName.split(' ');
  const firstLetter = array[0]?.charAt(0)?.toUpperCase();
  const secondLetter = array[1]?.charAt(0)?.toUpperCase();
  return firstLetter + secondLetter;
};
