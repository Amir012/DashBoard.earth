import React, { useEffect } from "react";
import { PropsWithChildren } from "react";
import {
    CioLogLevel,
    CustomerIO,
    CustomerIOEnv,
    CustomerioConfig,
    Region,
} from "customerio-reactnative";
import Config from "react-native-config";
import PushNotificationIOS from '@react-native-community/push-notification-ios';

interface NotificationsContextType {
    initCustomerIO: () => void;
    deviceToken: string | undefined;
}

const NotificationsContext = React.createContext<NotificationsContextType>({
    initCustomerIO: () => { },
    deviceToken: undefined,
});

const NotificationsProvider: React.FC<PropsWithChildren> = ({ children }) => {
    const [deviceToken, setDeviceToken] = React.useState<string | undefined>();

    const initCustomerIO = async () => {
        const customerData = new CustomerioConfig();
        customerData.logLevel = CioLogLevel.debug;
        customerData.enableInApp = true;

        const env = new CustomerIOEnv();
        env.siteId = Config.CUSTOMER_SITEID;
        env.apiKey = Config.CUSTOMER_APIKEY;
        env.region = Region.US;

        CustomerIO.initialize(env, customerData);
    };

    const handleTokenRegistration = (token: string) => {
        setDeviceToken(token);
    }

    useEffect(() => {
        PushNotificationIOS.addEventListener('register', handleTokenRegistration);

        return () => {
            PushNotificationIOS.removeEventListener('register');
        }
    }, []);

    return (
        <NotificationsContext.Provider
            value={{
                initCustomerIO,
                deviceToken,
            }}
        >
            {children}
        </NotificationsContext.Provider>
    );
};

const useNotifications = () => React.useContext(NotificationsContext);

export { NotificationsProvider, useNotifications };