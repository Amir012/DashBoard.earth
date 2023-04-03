import CIO from "react-native-customerio";
// const cio = new CIO(siteId, apiKey, [defaults]);
import Constants from "expo-constants";
const prod =
  Constants?.manifest2?.extra?.expoClient?.extra?.API_URL ===
    "https://api.dbe.la/graphql" ||
  Constants?.manifest?.extra?.API_URL === "https://api.dbe.la/graphql"
    ? true
    : false;

const siteId = prod ? "01e91161697458b438a4" : "e8cfabc7aa17cee5d32e";
const apiKey = prod ? "c1848adad406f59e911b" : "5d40d47bcddf573c336d";
const cio = new CIO(siteId, apiKey);

const useSegment = () => ({ Segment: { cio } });

export { useSegment };

// import {
//   CustomerIO,
//   CustomerioConfig,
//   CustomerIOEnv,
//   CioLogLevel,
//   Region,
// } from "customerio-reactnative";
// // const cio = new CIO(siteId, apiKey, [defaults]);
// import Constants from "expo-constants";
// const prod =
//   Constants?.manifest2?.extra?.expoClient?.extra?.API_URL ===
//     "https://api.dbe.la/graphql" ||
//   Constants?.manifest?.extra?.API_URL === "https://api.dbe.la/graphql"
//     ? true
//     : false;

// const siteId = prod ? "01e91161697458b438a4" : "e8cfabc7aa17cee5d32e";
// const apiKey = prod ? "c1848adad406f59e911b" : "5d40d47bcddf573c336d";
// env.region = Region.US
// const data = new CustomerioConfig();
// data.logLevel = CioLogLevel.debug;

// const env = new CustomerIOEnv();
// env.siteId = siteId;
// env.apiKey = apiKey;
// //  env.organizationId = Env.organizationId
// //organizationId is used to send in-app messages.
// env.region = Region.US;
// //Region is optional, defaults to Region.US. Use Region.EU for EU-based workspaces.

// const cio = CustomerIO.initialize(env, data);

// // const cio = new CIO(siteId, apiKey);

// const useSegment = () => ({ Segment: { cio } });

// export { useSegment };
