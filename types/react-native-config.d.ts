import { b } from "@storybook/react-native/dist/index.d-5b1baa07";

declare module 'react-native-config' {
    export interface NativeConfig {
        MIXPANEL_API_KEY?: string;
        BACKEND_URL?: string;
        BACKEND_URL_1?: string;
        ENVIRONMENT?: string;
        CUSTOMER_SITEID?: string;
        CUSTOMER_APIKEY?: string;
        FIREBASE_KEY?: string;
        FIREBASE_AUTH_DOMAIN?: string;
        FIREBASE_DATABASE_URL?: string;
        FIREBASE_PROJECT_ID?: string;
        FIREBASE_STORAGE_BUCKET?: string;
        FIREBASE_MESSAGING_SENDER_ID?: string;
        APPSFLYER_DEV_KEY?: string;
        APPSFLYER_APP_ID?: string;
        APPSFLYER_ENABLED?: boolean;
        GOOGLE_CLIENT_ID?: string;
    }
    
    export const Config: NativeConfig
    export default Config
  }