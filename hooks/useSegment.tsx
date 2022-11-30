import CIO from "react-native-customerio";
// const cio = new CIO(siteId, apiKey, [defaults]);
import Constants from "expo-constants";
const prod =
  Constants?.manifest2?.extra?.expoClient?.extra?.API_URL ===
    "https://api.dbe.la/graphql" ||
  Constants?.manifest?.extra?.API_URL === "https://api.dbe.la/graphql"
    ? true
    : false;

const cio = new CIO("01e91161697458b438a4", "c1848adad406f59e911b");

const useSegment = () => ({ Segment: { cio } });

// const siteId = !prod ? '01e91161697458b438a4' : 'e8cfabc7aa17cee5d32e';
// const apiKey = !prod ? 'c1848adad406f59e911b' : '5d40d47bcddf573c336d';
// const cio = new CIO(siteId, apiKey);

export { useSegment };
