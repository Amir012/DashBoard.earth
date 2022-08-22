
export const AnalyticsIncrement = (analytics, title , digit) => {

     analytics.people_set_once(title , 0);
      analytics.people_increment(title, digit);
};
