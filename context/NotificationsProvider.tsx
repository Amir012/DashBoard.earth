import React, { useEffect } from "react";
import { PropsWithChildren } from "react";
import {
    CioLogLevel,
    CustomerIO,
    CustomerIOEnv,
    CustomerioConfig,
    Region,
    PushPermissionStatus
} from "customerio-reactnative";
import Config from "react-native-config";
import PushNotificationIOS from '@react-native-community/push-notification-ios';
import { Platform } from "react-native";
import {
    LoggedInUserEmail,
    LoggedInUserId,
} from "services/state";
import { useRecoilValue } from "recoil";
import { analyticsService } from "services/analytics";
import { useSegment } from "hooks/useSegment";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { storageService } from "services/storage";

interface NotificationsContextType {
    initCustomerIO: () => void;
    deviceToken: string | undefined;
    registerDeviceToken: () => void;
    checkPushPermission: () => void;
}

const NotificationsContext = React.createContext<NotificationsContextType>({
    initCustomerIO: () => { },
    deviceToken: undefined,
    registerDeviceToken: () => { },
    checkPushPermission: () => { },
});

const NotificationsProvider: React.FC<PropsWithChildren> = ({ children }) => {
    const [deviceToken, setDeviceToken] = React.useState<string | undefined>();
    const [notificationPermission, setNotificationPermission] = React.useState<string | null>();
    const loggedInUserId = useRecoilValue(LoggedInUserId);
    const loggedInUserEmail = useRecoilValue(LoggedInUserEmail);
    const { Segment } = useSegment();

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

    const checkStoredNotificationPermission = async () => {
        const storedNotificationPermission = await storageService.getNotificationPermission();
        setNotificationPermission(storedNotificationPermission);
    }

    useEffect(() => {
        checkStoredNotificationPermission();
    }, []);

    useEffect(() => {
        console.log(`deviceToken: ${deviceToken} notificationPermission: ${notificationPermission}`);

        if (deviceToken && notificationPermission === PushPermissionStatus.Granted) {
            registerDeviceToken();
        }
    }, [deviceToken, notificationPermission]);

    const checkPushPermission = async () => {
        const storedNotificationPermission = await storageService.getNotificationPermission();
        if (storedNotificationPermission === null) {
            let permissionStatus = await CustomerIO.getPushPermissionStatus();

            if (permissionStatus !== PushPermissionStatus.Granted) {
                let permissionStatus = await CustomerIO.showPromptForPushNotifications({ ios: { sound: true, badge: true } });
                storageService.setNotificationPermission(permissionStatus);
                setNotificationPermission(permissionStatus);
            }
        } else {
            let permissionStatus = await CustomerIO.getPushPermissionStatus();
            if (permissionStatus !== storedNotificationPermission) {
                storageService.setNotificationPermission(permissionStatus);
            }
        }
    }

    const registerDeviceToken = async () => {
        let permissionStatus = await CustomerIO.getPushPermissionStatus();
        let platform: any = Platform.OS;

        if (!loggedInUserId) return;

        console.log(`permissionStatus: ${permissionStatus} deviceToken: ${deviceToken}`);

        if (permissionStatus === PushPermissionStatus.Granted) {
            analyticsService.track({
                event: "notification_settings",
                eventProperties: {
                    notifications_settings: "yes",
                },
                userId: loggedInUserId,
            });

            analyticsService.setCioUserProfile(loggedInUserId, {
                notifications_settings: "yes",
                email: loggedInUserEmail,
            });

            analyticsService.setMixpanelUserProfile({
                notifications_settings: "yes",
            });
        } else if (permissionStatus === PushPermissionStatus.Denied) {
            analyticsService.track({
                event: "notification_settings",
                eventProperties: {
                    notifications_settings: "no",
                },
                userId: loggedInUserId,
            });
            analyticsService.setCioUserProfile(loggedInUserId, {
                notifications_settings: "no",
                email: loggedInUserEmail,
            });

            analyticsService.setMixpanelUserProfile({
                notifications_settings: "no",
            });
        }
        if (true) {
            try {
                if (deviceToken) {
                    if (permissionStatus === PushPermissionStatus.Granted) {
                        CustomerIO.identify(loggedInUserEmail, {});
                        analyticsService.setCioUserProfile(loggedInUserId, {
                            push_token: permissionStatus || "",
                            email: loggedInUserEmail,
                        });

                        console.log(` CustomerIO.registerDeviceToken ${permissionStatus}`);
                        CustomerIO.registerDeviceToken(deviceToken);

                        analyticsService.setMixpanelUserProfile({
                            push_token: permissionStatus || "",
                        });
                        if (permissionStatus !== "") {
                            if (permissionStatus !== "") {
                                Segment?.cio?.addDevice(loggedInUserId, deviceToken, platform, {
                                    primary: true,
                                });
                            }
                        }
                    } else if (permissionStatus === PushPermissionStatus.Denied) {
                        analyticsService.setCioUserProfile(loggedInUserId, {
                            push_token: deviceToken || "",
                            email: loggedInUserEmail,
                        });
                        analyticsService.setMixpanelUserProfile({
                            push_token: deviceToken || "",
                        });
                    }
                }
            } catch (error) { }
        }
    }

    const handleTokenRegistration = (token: string) => {
        console.log(`handleTokenRegistration: ${token}`);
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
                registerDeviceToken,
                checkPushPermission,
            }}
        >
            {children}
        </NotificationsContext.Provider>
    );
};

const useNotifications = () => React.useContext(NotificationsContext);

export { NotificationsProvider, useNotifications };