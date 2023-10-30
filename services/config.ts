import Constants from "expo-constants";
import Config from "react-native-config";

class ConfigService {
  isProduction = () => {
    return Config.ENVIRONMENT === "production";
  };
}

export const config = new ConfigService();