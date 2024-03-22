import { useLazyQuery, useMutation, useQuery } from "@apollo/client";
import {
  UPDATE_USER_SETTINGS_NEIGHBORHOOD,
  UPDATE_USER_SETTINGS_TIMEZONE,
  USER_LOCATION_TYPE,
} from "modules/Actions";
import { CURRENT_USER_DATA } from "modules/Auth";
import {
  PropsWithChildren,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { useAppState } from "hooks/useAppState";
import { storageService } from "services/storage";
import { AppState } from "react-native";
import React from "react";
import { CURRENT_USER_NEIGHBORHOOD } from "modules/Program/queries";
import { Neighborhood } from "types/userTypes";
import { useRecoilValue, useSetRecoilState } from "recoil";
import { LocationTypeData } from "services/state";
import { GET_TOTAL_ACTION_WEEKS } from "modules/Objects";
import { TooltipStep } from "components/CompostActionTooltip";

interface UserSettingsValue {
  syncTimezone: () => void;
  showTrackingTooltip: boolean;
  tooltipStep: TooltipStep | undefined;
  setTooltipStep: (step: TooltipStep) => void;
  requestShowTooltip: (step: TooltipStep) => void;
  tryShowTrackingTooltip: () => void;
  tryHideTrackingTooltip: () => void;
  setFirstLaunchCompleted: () => void;
  updateCurrentNeighborhood: (value: Neighborhood) => void;
  currentNeighborhood: string;
  reset: () => void;
  totalActionWeeks?: number;
  updateImpact: () => void;
  removeCurrentNeighborhood: () => void;
  getUserNeighborhoodData: () => void;
}

const UserSettingsContext = React.createContext<UserSettingsValue>({
  syncTimezone: () => {},
  showTrackingTooltip: false,
  tooltipStep: undefined,
  setTooltipStep: () => {},
  requestShowTooltip: () => {},
  tryShowTrackingTooltip: () => {},
  tryHideTrackingTooltip: () => {},
  setFirstLaunchCompleted: () => {},
  updateCurrentNeighborhood: () => {},
  currentNeighborhood: "",
  reset: () => {},
  totalActionWeeks: undefined,
  updateImpact: () => {},
  removeCurrentNeighborhood: () => {},
  getUserNeighborhoodData: () => {},
});

const UserProvider: React.FC<PropsWithChildren> = ({ children }) => {
  const [shouldShowTooltip, setShouldShowTooltip] = useState<boolean>(true);
  const [showTrackingTooltip, setShowTrackingTooltip] =
    useState<boolean>(false);
  const [tooltipStep, setTooltipStep] = useState<TooltipStep | undefined>();
  const [totalActionWeeks, setTotalActionWeeks] = useState<number | undefined>(
    undefined
  );
  const [currentNeighborhood, setCurrentNeighborhood] = useState<string>("");
  const locationTypeData = useRecoilValue(LocationTypeData);
  const setLocationTypeData = useSetRecoilState(LocationTypeData);

  const { data: locationTypeResponse, loading: locationTypeLoading } = useQuery(
    USER_LOCATION_TYPE,
    {
      fetchPolicy: "network-only",
    }
  );

  const [getTotalActionWeeks, { data: actionWeekData, error }] = useLazyQuery(
    GET_TOTAL_ACTION_WEEKS,
    {
      context: { clientName: "customBE" },
      fetchPolicy: "no-cache",
    }
  );
  const [getUserNeighborhoodData, { data: userNeighborhoodData }] =
    useLazyQuery(CURRENT_USER_NEIGHBORHOOD, {
      fetchPolicy: "network-only",
    });

  const [UpdateTimezoneSetting] = useMutation(UPDATE_USER_SETTINGS_TIMEZONE);
  const [UpdateNeighborhoodSetting] = useMutation<unknown>(
    UPDATE_USER_SETTINGS_NEIGHBORHOOD
  );

  const { data: userData } = useQuery(CURRENT_USER_DATA, {
    fetchPolicy: "network-only",
  });

  useEffect(() => {
    if (locationTypeData && !locationTypeLoading) {
      setLocationTypeData(locationTypeResponse?.userLocationTypes?.nodes);
    }
  }, [locationTypeData, locationTypeLoading]);

  useEffect(() => {
    setFirstLaunchSetting();
    getUserNeighborhoodData();
  }, []);

  const updateImpact = useCallback(async () => {
    if (userNeighborhoodData?.getCurrentUser?.userSetting?.neighbourhood) {
      getTotalActionWeeks({
        variables: {
          neighbourhood:
            userNeighborhoodData?.getCurrentUser?.userSetting?.neighbourhood,
        },
      });
    }
  }, [userNeighborhoodData]);

  useEffect(() => {
    updateImpact();

    if (userNeighborhoodData?.getCurrentUser?.userSetting?.neighbourhood) {
      setCurrentNeighborhood(
        userNeighborhoodData?.getCurrentUser?.userSetting?.neighbourhood
      );
    } else if (currentNeighborhood) {
      setCurrentNeighborhood("");
    }
  }, [userNeighborhoodData]);

  useEffect(() => {
    if (actionWeekData?.getTotalActionWeeks) {
      setTotalActionWeeks(actionWeekData?.getTotalActionWeeks);
    } else if (actionWeekData !== undefined) {
      if (actionWeekData?.getTotalActionWeeks === 0) {
        setTotalActionWeeks(1);
      } else {
        setTotalActionWeeks(undefined);
      }
    }
  }, [actionWeekData]);

  const updateCurrentNeighborhood = useCallback(
    async (neighborhood: Neighborhood) => {
      if (userNeighborhoodData?.getCurrentUser?.id) {
        const settingId = userNeighborhoodData?.getCurrentUser?.userSetting?.id;
        const userId = userNeighborhoodData?.getCurrentUser?.id;

        await UpdateNeighborhoodSetting({
          variables: {
            location: {
              type: "Point",
              coordinates: [neighborhood.coords.lat, neighborhood.coords.lng],
            },
            userId: userId,
            id: settingId,
            neighborhood: neighborhood.neighborhood,
          },
        });

        setCurrentNeighborhood(neighborhood.neighborhood);
      }
    },
    [userNeighborhoodData]
  );

  const removeCurrentNeighborhood = useCallback(async () => {
    if (userNeighborhoodData?.getCurrentUser?.id) {
      const settingId = userNeighborhoodData?.getCurrentUser?.userSetting?.id;
      const userId = userNeighborhoodData?.getCurrentUser?.id;

      await UpdateNeighborhoodSetting({
        variables: {
          location: null,
          userId: userId,
          id: settingId,
          neighborhood: null,
        },
      });

      setCurrentNeighborhood("");
    }
  }, [userNeighborhoodData]);

  const setFirstLaunchSetting = useCallback(async () => {
    const storedValue = await storageService.getCompostFirstLaunch();
    if (storedValue !== null && storedValue !== undefined) {
      setShouldShowTooltip(storedValue);
      setTooltipStep(TooltipStep.SPROUTS);
    }
  }, []);

  const setFirstLaunchCompleted = useCallback(async () => {
    await storageService.setCompostFirstLaunch(false);
    setShouldShowTooltip(false);
    setTooltipStep(undefined);
    setShowTrackingTooltip(false);
  }, []);

  const reset = useCallback(async () => {
    setCurrentNeighborhood("");
  }, []);

  const tryShowTrackingTooltip = useCallback(
    (step?: TooltipStep) => {
      if (shouldShowTooltip) {
        if (step) {
          setTooltipStep(step);
        }
        setShowTrackingTooltip(true);
      }
    },
    [shouldShowTooltip]
  );

  const tryHideTrackingTooltip = useCallback(() => {
    if (showTrackingTooltip) {
      setShowTrackingTooltip(false);
    }
  }, [shouldShowTooltip]);

  const requestShowTooltip = useCallback((step: TooltipStep) => {
    setTooltipStep(step);
    setShouldShowTooltip(true);
  }, []);

  const syncTimezone = useCallback(async () => {
    const userId = await storageService.getUserId();

    if (userId && userData?.getCurrentUser?.userSetting?.id) {
      const storedTimezone = await storageService.getUserSettingTimezone();
      let currentTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

      if (storedTimezone !== currentTimezone) {
        await storageService.setUserSettingTimezone(currentTimezone);

        UpdateTimezoneSetting({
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
        setFirstLaunchCompleted,
        tryShowTrackingTooltip,
        tryHideTrackingTooltip,
        requestShowTooltip,
        showTrackingTooltip,
        tooltipStep,
        setTooltipStep,
        updateCurrentNeighborhood,
        currentNeighborhood,
        reset,
        totalActionWeeks,
        updateImpact,
        removeCurrentNeighborhood,
        getUserNeighborhoodData,
      }}
    >
      {children}
    </UserSettingsContext.Provider>
  );
};

const useUserSettings = () => React.useContext(UserSettingsContext);

export { useUserSettings, UserProvider };
