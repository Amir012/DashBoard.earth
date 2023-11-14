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
import * as Notifications from "expo-notifications";

const NotificationsContext = React.createContext({
    initCustomerIO: () => { },
});

const NotificationsProvider: React.FC<PropsWithChildren> = ({ children }) => {
    const initCustomerIO = async () => {
        const customerData = new CustomerioConfig();
        customerData.logLevel = CioLogLevel.debug;
        customerData.enableInApp = true;
        customerData.autoTrackPushEvents = false;

        const env = new CustomerIOEnv();
        env.siteId = Config.СUSTOMER_SITEID;
        env.apiKey = Config.СUSTOMER_APIKEY;
        env.region = Region.US;

        CustomerIO.initialize(env, customerData);
    };

    useEffect(() => {
        Notifications.addNotificationReceivedListener(notification => {
            const payload = notification?.request?.trigger?.payload;
            if (payload) {
                CustomerIO.pushMessaging().trackNotificationReceived(payload);
            }
        });

        // Receives response when user interacts with the push notification
        Notifications.addNotificationResponseReceivedListener(response => {
            const payload = response?.notification?.request?.trigger?.payload;
            if (payload) {
                CustomerIO.pushMessaging().trackNotificationResponseReceived(payload);
            }
        });
    }, []);



    return (
        <NotificationsContext.Provider
            value={{
                initCustomerIO,
            }}
        >
            {children}
        </NotificationsContext.Provider>
    );
};

const useNotifications = () => React.useContext(NotificationsContext);

export { NotificationsProvider, useNotifications };