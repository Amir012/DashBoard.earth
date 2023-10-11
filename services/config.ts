import Constants from "expo-constants";

class ConfigService {
    isProduction = () => {
        Constants?.manifest2?.extra?.expoClient?.extra?.API_URL ===
        "https://api.dbe.la/graphql" ||
      Constants?.manifest?.extra?.API_URL === "https://api.dbe.la/graphql"
        ? true
        : false
    };
}

export const config = new ConfigService();