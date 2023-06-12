import appsFlyer from "react-native-appsflyer";

export const AppsFlyer = (eventName: any, eventValues: any) => {
    appsFlyer.logEvent(
      eventName,
      eventValues,
      (res) => {console.log(res, " wehusdfihnbhdf")},
      (err) => {}
    );
};
