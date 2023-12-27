import React, { useEffect } from "react";
import { PropsWithChildren } from "react";
import {
    CioLogLevel,
    CustomerIO,
    CustomerIOEnv,
    CustomerioConfig,
    Region,
    PushPermissionStatus,
    CustomerIOPushMessaging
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
    notificationPermission: PushPermissionStatus | null;
}

const NotificationsContext = React.createContext<NotificationsContextType>({
    initCustomerIO: () => { },
    deviceToken: undefined,
    registerDeviceToken: () => { },
    checkPushPermission: () => { },
    notificationPermission: null,
});

const NotificationsProvider: React.FC<PropsWithChildren> = ({ children }) => {
    const [notificationPermission, setNotificationPermission] = React.useState<PushPermissionStatus | null>();
    const [deviceToken, setDeviceToken] = React.useState<string | undefined>();
    const loggedInUserId = useRecoilValue(LoggedInUserId);
    const loggedInUserEmail = useRecoilValue(LoggedInUserEmail);
    const { Segment } = useSegment();

    useEffect(() => {
        PushNotificationIOS.addEventListener('register', handleTokenRegistration);

        return () => {
            PushNotificationIOS.removeEventListener('register');
        }
    }, []);

    const handleTokenRegistration = (token: string) => {
        console.log(`handleTokenRegistration: ${token}`);
        setDeviceToken(token);
    }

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

    const checkDeviceToken = async () => {
        try
        {
            const token = await CustomerIO.pushMessaging().getRegisteredDeviceToken();
            console.log(`checkDeviceToken: ${token}`);
            if (token) {
                setDeviceToken(token);
            }
        }
        catch (error)
        {
            console.log(`checkDeviceToken error: ${error}`);
        }
    };

    useEffect(() => {
        checkStoredNotificationPermission();
        if (loggedInUserId) {
            checkDeviceToken(); 
        }
    }, []);

    const checkPushPermission = async () => {
        const storedNotificationPermission = await storageService.getNotificationPermission();
        if (storedNotificationPermission === null) {
            let permissionStatus = await CustomerIO.getPushPermissionStatus();

            if (permissionStatus !== PushPermissionStatus.Granted) {
                let permissionStatus = await CustomerIO.showPromptForPushNotifications({ ios: { sound: true, badge: true } });
                storageService.setNotificationPermission(permissionStatus);
                setNotificationPermission(permissionStatus);

                registerDeviceToken();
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

        let token = deviceToken;

        console.log(`token: ${token}`);

        if (!deviceToken) {
            token = await CustomerIO.pushMessaging().getRegisteredDeviceToken();
            setDeviceToken(token);
        }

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
                if (token) {
                    if (permissionStatus === PushPermissionStatus.Granted) {
                        CustomerIO.identify(loggedInUserEmail, {});
                        analyticsService.setCioUserProfile(loggedInUserId, {
                            push_token: permissionStatus || "",
                            email: loggedInUserEmail,
                        });

                        console.log(` CustomerIO.registerDeviceToken ${permissionStatus}`);
                        CustomerIO.registerDeviceToken(token);

                        analyticsService.setMixpanelUserProfile({
                            push_token: permissionStatus || "",
                        });
                        if (permissionStatus !== "") {
                            if (permissionStatus !== "") {
                                Segment?.cio?.addDevice(loggedInUserId, token, platform, {
                                    primary: true,
                                });
                            }
                        }
                    } else if (permissionStatus === PushPermissionStatus.Denied) {
                        analyticsService.setCioUserProfile(loggedInUserId, {
                            push_token: token || "",
                            email: loggedInUserEmail,
                        });
                        analyticsService.setMixpanelUserProfile({
                            push_token: token || "",
                        });
                    }
                }
            } catch (error) { }
        }
    }

    return (
        <NotificationsContext.Provider
            value={{
                initCustomerIO,
                deviceToken,
                registerDeviceToken,
                checkPushPermission,
                notificationPermission
            }}
        >
            {children}
        </NotificationsContext.Provider>
    );
};

const useNotifications = () => React.useContext(NotificationsContext);

export { NotificationsProvider, useNotifications };