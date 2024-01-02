import moment from 'moment';

export const getRecurringDay = (action, TreesData) => {
  let actionDay = "Today";
  const dataIs = TreesData?.userActions?.nodes?.find((value) => action?.id === value?.action?.id);
  if (dataIs) {
    actionDay = dateDisplaying(dataIs?.updatedAt, dataIs?.action?.recurringInterval?.days, dataIs?.action?.title);
  } else {
    actionDay = dateDisplaying(action?.createdAt, action?.recurringInterval?.days, action?.title);
  }
  return actionDay;
};

export const myPathRecurringDay = (action, TreesData) => {
  let actionDay = "Today";
  const dataIs = TreesData?.completedUserActions?.nodes?.find((value) => action?.id === value?.action?.id);
  if (dataIs) {
    actionDay = dateDisplaying(dataIs?.updatedAt, dataIs?.action?.recurringInterval?.days, dataIs?.action?.title);
  } else {
    actionDay = dateDisplaying(action?.createdAt, action?.recurringInterval?.days, action?.title);
  }
  return actionDay;
};

export const dateDisplaying = (dateIs, intervalDate, title) => {
  let display = "Today";
  let start = moment(dateIs).format('YYYY-MM-DD');
  let end = moment(new Date());
  let days = end.diff(start, 'days');
  let interval = intervalDate - days;
  if (interval > 0) {
    display = moment(new Date()).startOf("day").add(interval, 'days').format('MMM DD');
  }
  if (moment(new Date()).startOf("day").add(interval, 'days') < moment(new Date()).startOf("day")) {
    display = "Now";
  }
  return display;
}