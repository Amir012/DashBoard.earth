import { registerRootComponent } from 'expo';
import { Text } from "react-native";
import { TextInput } from 'react-native-paper';
import { initializeApp } from "firebase/app";
import LogRocket from "@logrocket/react-native";
import appsFlyer from "react-native-appsflyer";
import { Settings } from 'react-native-fbsdk-next';
import Constants from "expo-constants";

import App from './App';

TextInput.defaultProps = TextInput.defaultProps || {}; TextInput.defaultProps.allowFontScaling = false; Text.defaultProps = Text.defaultProps || {}; Text.defaultProps.allowFontScaling = false;

let AppEntryPoint = App;

console.log(Constants?.expoConfig?.extra?.storybookEnabled);

if (Constants?.expoConfig?.extra?.storybookEnabled === 'true') {
    AppEntryPoint = require('./.storybook').default;
} else {
    LogRocket.init("vkwvfj/production-mobile-app", {
        console: {
            isEnabled: false,
        },
    });
    
    const firebaseConfig = {
        apiKey:
            "AAAADV6UpsE:APA91bHop9TZ22aekZa35-buVMCD92nNmRzBJsoAORiHDWwR438WD3QEfJvFq7s8hIqYawezWr8YotFg3GeROcjdHBr16cqdo2IoLkdyfGczWGKty31dO54e5xfD5NpIPQjYu20mHJ0C",
        authDomain: "dashboard-earth-c28ea.firebaseapp.com",
        databaseURL: "https://dashboard-earth-c28ea.firebaseio.com",
        projectId: "dashboard-earth-c28ea",
        storageBucket: "dashboard-earth-c28ea.appspot.com",
        messagingSenderId: 57421375169,
    };
    
    initializeApp(firebaseConfig);
    
    Settings.setAppID('502763768214419');
    Settings.initializeSDK();
    
    appsFlyer.initSdk(
        {
            devKey: "bpxnejQNSSoSFkTYZjCTiW",
            isDebug: false,
            appId: "id1444355623",
            onInstallConversionDataListener: true, //Optional
            onDeepLinkListener: true, //Optional
            timeToWaitForATTUserAuthorization: 10, //for iOS 14.5
        },
        (result) => {
            console.log(result);
        },
        (error) => {
            console.error(error);
        }
    );
}    

// registerRootComponent calls AppRegistry.registerComponent('main', () => App);
// It also ensures that whether you load the app in Expo Go or in a native build,
// the environment is set up appropriately
registerRootComponent(AppEntryPoint);
