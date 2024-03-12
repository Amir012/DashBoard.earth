import { registerRootComponent } from 'expo';
import { Text } from "react-native";
import { TextInput } from 'react-native-paper';
import { initializeApp } from "firebase/app";
import LogRocket from "@logrocket/react-native";
import appsFlyer from "react-native-appsflyer";
import { Settings } from 'react-native-fbsdk-next';
import Constants from "expo-constants";
import Config from "react-native-config";

import App from './App';

TextInput.defaultProps = TextInput.defaultProps || {}; TextInput.defaultProps.allowFontScaling = false; Text.defaultProps = Text.defaultProps || {}; Text.defaultProps.allowFontScaling = false;

let AppEntryPoint = App;

if (Constants?.expoConfig?.extra?.storybookEnabled === 'true') {
    AppEntryPoint = require('./.storybook').default;
} else {
    LogRocket.init("vkwvfj/production-mobile-app", {
        console: {
            isEnabled: false,
        },
    });
    
    const firebaseConfig = {
        apiKey: Config.FIREBASE_KEY,
        authDomain: Config.FIREBASE_AUTH_DOMAIN,
        databaseURL: Config.FIREBASE_DATABASE_URL,
        projectId: Config.FIREBASE_PROJECT_ID,
        storageBucket: Config.FIREBASE_STORAGE_BUCKET,
        messagingSenderId: Config.FIREBASE_MESSAGING_SENDER_ID,
    };
    
    initializeApp(firebaseConfig);
    
    Settings.setAppID('502763768214419');
    Settings.initializeSDK();
    
    if (Config.APPSFLYER_ENABLED) {
        appsFlyer.initSdk(
            {
                devKey: Config.APPSFLYER_DEV_KEY,
                isDebug: false,
                appId: Config.APPSFLYER_APP_ID,
                onInstallConversionDataListener: true, //Optional
                onDeepLinkListener: true, //Optional
                timeToWaitForATTUserAuthorization: 10, //for iOS 14.5
                manualStart: true,
            },
            (result) => {
                console.log(result);
            },
            (error) => {
                console.error(error);
            }
        );
    }
   
}    

// registerRootComponent calls AppRegistry.registerComponent('main', () => App);
// It also ensures that whether you load the app in Expo Go or in a native build,
// the environment is set up appropriately
registerRootComponent(AppEntryPoint);
