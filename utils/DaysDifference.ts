export const DaysDifference = (item) => {
  const secondDate = new Date();
  const oneDay = 24 * 60 * 60 * 1000;
  const firstDate = new Date(item?.createdAt);
  return Math.round(Math.abs((secondDate - firstDate) / oneDay));
};

export const DaysDifferenceUpdatedAt = (item) => {
  const secondDate = new Date();
  const oneDay = 24 * 60 * 60 * 1000;
  const firstDate = new Date(item?.updatedAt);
  return Math.round(Math.abs((secondDate - firstDate) / oneDay));
};
