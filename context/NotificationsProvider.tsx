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

const NotificationsContext = React.createContext({
    initCustomerIO: () => { },
});

const NotificationsProvider: React.FC<PropsWithChildren> = ({ children }) => {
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