import { useMutation, useQuery } from "@apollo/client";
import { UPDATE_USER_SETTINGS_TIMEZONE } from "modules/Actions";
import { CURRENT_USER_DATA } from "modules/Auth";
import { PropsWithChildren, useCallback, useEffect, useRef } from "react";
import { useAppState } from "hooks/useAppState";
import { storageService } from "services/storage";
import { AppState } from "react-native";
import React from "react";

interface UserSettingsValue {
  syncTimezone: () => void;
  isFirstLaunch: boolean;
  setFirstLaunchCompleted: () => void;
  showCompostTooltip: boolean;
  checkCompostTooltip: () => void;
  compostTooltipPosition: number | undefined;
  setCompostTooltipPosition: (value: number | undefined) => void;
}

const UserSettingsContext = React.createContext<UserSettingsValue>({
  syncTimezone: () => {},
  isFirstLaunch: true,
  setFirstLaunchCompleted: () => {},
  checkCompostTooltip: () => {},
  showCompostTooltip: false,
  compostTooltipPosition: undefined,
  setCompostTooltipPosition: () => {},
});

const UserSettingsProvider: React.FC<PropsWithChildren> = ({ children }) => {
  const [isFirstLaunch, setIsFirstLaunch] = React.useState<boolean>(true);
  const [showCompostTooltip, setShowCompostTooltip] = React.useState<boolean>(false);
  const [compostTooltipPosition, setCompostTooltipPosition] = React.useState<number | undefined>();

  const [UpdateUserSetting] = useMutation(UPDATE_USER_SETTINGS_TIMEZONE);
  const { data: userData } = useQuery(CURRENT_USER_DATA, {
    fetchPolicy: "network-only",
  });

  useEffect(() => {
    setFirstLaunchSetting();
  }, []);

  const setFirstLaunchSetting = useCallback(async () => {
    const storedValue = await storageService.getCompostFirstLaunch();
    if (storedValue !== null && storedValue !== undefined) {
      setIsFirstLaunch(storedValue);
    }
  }, []);

  const setFirstLaunchCompleted = useCallback(async () => {
    await storageService.setCompostFirstLaunch(false);
    setIsFirstLaunch(false);
    setShowCompostTooltip(false);
  }, []);

  const checkCompostTooltip = useCallback(async () => {
    if (isFirstLaunch) {
      setShowCompostTooltip(true);
    }
  }, [isFirstLaunch]);

  const syncTimezone = useCallback(async () => {
    const userId = await storageService.getUserId();

    if (userId && userData?.getCurrentUser?.userSetting?.id) {
      const storedTimezone = await storageService.getUserSettingTimezone();
      let currentTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

      if (storedTimezone !== currentTimezone) {
        await storageService.setUserSettingTimezone(currentTimezone);

        UpdateUserSetting({
          variables: {
            userId: userId,
            id: userData?.getCurrentUser?.userSetting?.id,
            timezone: currentTimezone,
          },
        });
      }
    }
  }, [userData?.getCurrentUser?.userSetting?.id]);

  const onAppStateChange = useCallback(
    async (appState: string) => {
      if (appState === "active") {
        syncTimezone();
      }
    },
    [userData?.getCurrentUser?.userSetting?.id]
  );

  let state = useRef(AppState.currentState);
  useEffect(() => {
    onAppStateChange(state?.current);
  }, [onAppStateChange]);

  useAppState(onAppStateChange);

  return (
    <UserSettingsContext.Provider
      value={{
        syncTimezone,
        isFirstLaunch,
        setFirstLaunchCompleted,
        checkCompostTooltip,
        showCompostTooltip,
        compostTooltipPosition,
        setCompostTooltipPosition,
      }}
    >
      {children}
    </UserSettingsContext.Provider>
  );
};

const useUserSettings = () => React.useContext(UserSettingsContext);

export { useUserSettings, UserSettingsProvider };

