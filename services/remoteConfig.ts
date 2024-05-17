import type { FirebaseRemoteConfigTypes } from "@react-native-firebase/remote-config";
import remoteConfig from "@react-native-firebase/remote-config";

// Usage - https://rnfirebase.io/remote-config/usage

const remoteConfigDefaults = {};

const configValues = {
  // fetch config, cache for 5mins. This cache persists when app is reloaded
  minimumFetchIntervalMillis: 300,
};

// Add all remote config properties here
const RemoteConfigProperties = [
  "SPLASHSCREEN",
  "Varients",
  "Onboarding_1",
] as const;

type RemoteConfigProperty = (typeof RemoteConfigProperties)[number];

type RemoteStringValue = string | undefined;

class RemoteConfig {
  init() {
    remoteConfig()
      .setDefaults(remoteConfigDefaults)
      .then(() => remoteConfig().setConfigSettings(configValues))
      .then(() => {
        remoteConfig()
          .fetchAndActivate()
          .then((activated) => {
            if (activated) {
              console.log("Remote config fetched & activated!");
              if (__DEV__) console.log(remoteConfig().getAll());
            } else {
              console.log("Remote config NOT activated!");
            }
          })
          .catch(() => {
            console.log("Remote config failed to fetch");
          });
      })
      .catch(() => {
        console.log("Remote config not activated - something went wrong");
      });
  }

  getBoolean(key: RemoteConfigProperty): boolean {
    return remoteConfig().getValue(key).asBoolean();
  }

  getString(key: RemoteConfigProperty): RemoteStringValue {
    return remoteConfig().getValue(key).asString();
  }

  listProperties(): FirebaseRemoteConfigTypes.ConfigValues {
    return remoteConfig().getAll();
  }
}

export const remoteConfigService = new RemoteConfig();
