import { useLazyQuery, useMutation, useQuery } from "@apollo/client";
import BottomSheet, { BottomSheetView } from "@gorhom/bottom-sheet";
import LogRocket from "@logrocket/react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  useFocusEffect,
  useIsFocused,
  useNavigation,
  useNavigationState,
  useRoute,
  useScrollToTop,
} from "@react-navigation/native";
import LargePrimaryButton from "components/LargePrimaryButton";
import LogoutModal from "components/LogoutModal";
import { TooltipOveraly } from "components/TrackTooltip";
import useScreenHeight from "components/UserscreenHeight";
import { AppsFlyer } from "constants/AppsFlyer";
import Colors from "constants/Colors";
import { useImpacts } from "context/ImpactProvider";
import { useNotifications } from "context/NotificationsProvider";
import { useSprouts } from "context/SproutsProvider";
import { useUserSettings } from "context/UserProvider";
import { useAppState } from "hooks/useAppState";
import useTrackActions from "hooks/useTrackActions";
import {
  All_Track_Action,
  CREATE_COMPOST_UPDATE_USER_ACTION_WEEK,
  CREATE_COMPOST_USER_ACTION,
  GET_COMPOST_ACTION_COMPLETEION_COUNT,
  UPDATE_COMPOST_USER_ACTION,
} from "modules/Actions";
import { CURRENT_USER_DISPLAY_NAME } from "modules/Auth";
import moment from "moment";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  AppState,
  BackHandler,
  Dimensions,
  Keyboard,
  ScrollView,
  TextInput,
  View,
  findNodeHandle,
} from "react-native";
import { ActivityIndicator } from "react-native-paper";
import { useRecoilValue, useSetRecoilState } from "recoil";
import TrackImageComponent from "screens/Tracking/HomeScreen/components/TrackImageComponent";
import { analyticsService } from "services/analytics";
import { apiClient2 } from "services/api";
import {
  CompostRecoilData,
  LanguageData,
  LoggedInUserEmail,
  LoggedInUserId,
  setDefaultTabKey,
  setEWaste,
  setEnergyBill,
} from "services/state";
import { storageService } from "services/storage";
import { TooltipStep } from "types/tooltip";
import { LanguageTranslation } from "utils/LanguageData";
import { useDelayedMountHook } from "utils/hooks";
import global from "../../../services/global";
import { useLazyQuery, useMutation, useQuery } from "@apollo/client";
import EmptyStateComponent from "../HomeScreen/components/EmptyImpactCard";
import { RenderTabs } from "../HomeScreen/components/ImpactTab";
import CompleteionModal from "../components/CompletionModal";
import ImpactTab from "./Tabs/ImpactTab";
import NeighborhoodLATab from "./Tabs/NeighborhoodLATab";
import NeighborhoodTab from "./Tabs/NeighborhoodTab";
import SelectNeighborhoodTab from "./Tabs/SelectNeighborhoodTab";
import { apiClient2 } from "services/api";
import AsyncStorage from "@react-native-async-storage/async-storage";
import LogoutModal from "components/LogoutModal";
import LogRocket from "@logrocket/react-native";
import { CURRENT_USER_DISPLAY_NAME } from "modules/Auth";
import { useSprouts } from "context/SproutsProvider";
import { useDelayedMountHook } from "utils/hooks";
import { useUserSettings } from "context/UserProvider";
import {
  useFocusEffect,
  useIsFocused,
  useRoute,
  useScrollToTop,
} from "@react-navigation/native";
import { storageService } from "services/storage";
import { useNotifications } from "context/NotificationsProvider";
import { useAppState } from "hooks/useAppState";
import { useImpacts } from "context/ImpactProvider";
import TrackingActions from "./components/TrackingActions";
import CompleteionModal from "../components/CompletionModal";
import { RenderTabs } from "./components/RenderTabs";
import EmptyStateComponent from "../HomeScreen/components/EmptyImpactCard";
import LargePrimaryButton from "components/LargePrimaryButton";
import BottomSheet, { BottomSheetView } from "@gorhom/bottom-sheet";
import useScreenHeight from "components/UserscreenHeight";
import TrackImageComponent from "screens/Tracking/HomeScreen/components/TrackImageComponent";
import { TooltipOveraly } from "components/TrackTooltip";
import { TooltipStep } from "types/tooltip";
import { useNavigation } from "@react-navigation/native";

const TrackingHomeScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();

  const language = useRecoilValue(LanguageData);
  const [selectedItem, setSelectedItem] = useState<number>(0);
  const [meTabModal, setMeTabModal] = useState(false);
  const [loading, setLoading] = useState(true);

  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const scrollTabsRef = useRef<ScrollView>(null);
  const [notificationModal, setNotificationModal] = useState(false);
  const [CompostLoading, setCompostLoading] = useState(false);
  const [CompostData, setCompostData] = useState<any>(null);
  const getDefaultTab = useRecoilValue(setDefaultTabKey);
  const setDefaultTab = useSetRecoilState(setDefaultTabKey);
  const setEWasteValue = useSetRecoilState(setEWaste);
  const setCompost = useSetRecoilState(CompostRecoilData);
  const setEnergyBillValue = useSetRecoilState(setEnergyBill);
  const scrollRef = useRef<ScrollView>(null);
  const textInput = useRef<TextInput>(null);
  const { initCustomerIO, checkPushPermission } = useNotifications();
  const isFocused = useIsFocused();
  const { getUserImpacts } = useImpacts();
  const [buttomSheetIndex, setButtomSheetIndex] = useState(-1);
  
  useScrollToTop(scrollRef);
  const loggedInUserEmail = useRecoilValue(LoggedInUserEmail);
  const [createCompostUserAction]  = useMutation(CREATE_COMPOST_USER_ACTION);
  const [updateCompostUserAction]=useMutation(COMPLETE_COMPOST_USER_ACTION);
  const [updatePLantAndTransitUserAction] = useMutation(UPDATE_COMPOST_USER_ACTION);
  const { impacts } = useImpacts();
  const [filteredData, setFilteredData] = useState([]);
  const [PlantBaseModal, setPlantBaseModal] = useState(false);
  const [TransitModal, setTransitModal] = useState(false);
  const [PlantBaseActionCompleteion, setPLantBaseActionCompleteion] =
    useState(false);
  const [TranitNoCompleteion, setTranitNoCompleteion] = useState(false);
  const [CompostNoCompleteion, setCompostNoCompleteion] = useState(false);
  const [PlantBaseLoading, setPlantBaseLoading] = useState(false);
  const [TransitLoading, setTransitLoading] = useState(false);
  const [PlantBasedData, setPlantBasedData] = useState<any>(null);
  const [TransitData, setTransitData] = useState<any>(null);

  const { updateSprouts, fetchStreak, incrementStreak } = useSprouts();
  const {
    currentNeighborhood,
    totalActionWeeks,
    updateImpact,
    getUserNeighborhoodData,
  } = useUserSettings();
  const appState = useRef(AppState.currentState);

  const [recurringActions, setRecurringActions] = useState([]);
  const [nonRecurringActions, setNonRecurringActions] = useState([]);
  const bottomSheetRef = useRef<BottomSheet>(null);
  const isScreenHeightLessThan700 = useScreenHeight();
  const {
    showTrackingTooltip,
    tooltipStep,
    tryShowTrackingTooltip,
    tryHideTrackingTooltip,
  } = useUserSettings();

  useEffect(() => {
    if (getDefaultTab) {
      setDefaultTab(false);
      setSelectedItem(0);
      scrollToItem(0);
    }
  }, [getDefaultTab]);

  useEffect(() => {
    if (isFocused && !global.onBoardingNotification) {
      tryShowTrackingTooltip();
      callActions();
    } else {
      tryHideTrackingTooltip();
    }
  }, [isFocused]);

  useFocusEffect(
    React.useCallback(() => {
      scrollRef.current?.scrollTo({
        y: 0,
      });
      fetchStreak();
    }, [])
  );

  const onAppStateChange = useCallback(async (appState: string) => {
    if (appState === "active") {
      fetchStreak();
    }
  }, []);

  useAppState(onAppStateChange);

  const callActions = () => {
    getActions();
  };

  useEffect(() => {
    callActions();
    getUserNeighborhoodData();
    getUserImpacts();
  }, []);

  useEffect(() => {
    const subscription = AppState.addEventListener(
      "change",
      async (nextAppState) => {
        if (
          appState.current.match(/inactive|background/) &&
          nextAppState === "active"
        ) {
          callActions();
        }
        appState.current = nextAppState;
      }
    );
    return () => {
      subscription.remove();
    };
  }, []);

  const [getCompostCount, { data: compostCount, loading: compostLoading }] =
    useLazyQuery(GET_COMPOST_ACTION_COMPLETEION_COUNT, {
      client: apiClient2,
      fetchPolicy: "no-cache",
    });

  const { data: userData, loading: userDataLoading } = useQuery(
    CURRENT_USER_DISPLAY_NAME,
    {
      fetchPolicy: "no-cache",
    }
  );
  const [getActions, { data: Actions, loading: ActionsLoading }] = useLazyQuery(
    All_Track_Action,
    {
      client: apiClient2,
      fetchPolicy: "no-cache",
    }
  );

  useEffect(() => {
    if (!ActionsLoading && Actions) {
      const actionsArray = Actions.getActionDetails;

      const recurring = actionsArray.filter(
        (action: any) => action?.isRecurring
      );
      const nonRecurring = actionsArray.filter(
        (action: any) => !action?.isRecurring
      );

      setRecurringActions(recurring);
      setNonRecurringActions(nonRecurring);
    }
  }, [Actions, ActionsLoading]);

  useEffect(() => {
    initCustomerIO();
  }, []);

  const handleNotificationPermissions = async () => {
    const userInfo = await AsyncStorage.getItem("USER_INFO");
    if (global.onBoardingNotification) {
      if (userInfo === "defaultUser" && userInfo) {
        return;
      } else {
        await checkPushPermission();
        global.onBoardingNotification = false;
      }

      if (isFocused) {
        tryShowTrackingTooltip();
      }
    } else {
      if (isFocused) {
        tryShowTrackingTooltip();
      }
    }
  };

  // we need to delay requesting push permission a bit
  // otherwise it will freeze the screen transition
  useDelayedMountHook(() => {
    handleNotificationPermissions();
  });
  const Action_Tapped_Analytics = (item: any) => {
    analyticsService.track({
      event: "action_tapped",
      userId: loggedInUserId,
      eventProperties: {
        action_name: item?.name || "",
        recurring: item?.isRecurring,
      },
    });
  };
  useEffect(() => {
    (async () => {
      if (!global.onBoardingNotification) {
        if (userData && !userDataLoading && loggedInUserId) {
          LogRocket.identify(loggedInUserId, {
            name: userData?.getCurrentUser?.userSetting?.firstName,
            email: loggedInUserEmail,
          });
        }
      }
    })();
  }, [userData]);

  useEffect(() => {
    getCompostCount();
  }, []);

  const notificationPrompt = async () => {
    try {
      checkPushPermission();
    } catch (error) {
      console.log("error", error);
    }

    if (isFocused) {
      tryShowTrackingTooltip();
    }
  };

  useEffect(() => {
    if (!compostLoading) {
      let filteredDataCount: any = [];
      let indexCount = 0;
      compostCount?.getCurrentActionWeek?.forEach((item: any) => {
        if (indexCount <= 2 && item?.user?.profilePicture !== null) {
          filteredDataCount.push({ ...item.user });
          indexCount++;
        }
      });
      compostCount?.getCurrentActionWeek?.forEach((item: any) => {
        if (indexCount <= 2 && item?.user?.profilePicture === null) {
          filteredDataCount.push({ ...item.user });
          indexCount++;
        }
      });
      setFilteredData(filteredDataCount);
    }
  }, [compostLoading, compostCount]);

  const handleItemClick = (itemId: any) => {
    if (itemId === 0) {
      analyticsService.track({
        event: "MVP_homescreen_your_tab_clicked",
        userId: loggedInUserId,
      });
    } else if (itemId === 1) {
      analyticsService.track({
        event: "MVP_homescreen_neighborhood_tab_clicked",
        userId: loggedInUserId,
      });
    } else if (itemId === 2) {
      analyticsService.track({
        event: "MVP_homescreen_city_tab_clicked",
        userId: loggedInUserId,
      });
    }
    setSelectedItem(itemId);
    scrollToItem(itemId);
  };
  const handleImpact=(itemId: any)=>{
    setSelectedItem(itemId);
    scrollToItem(itemId);
  }
  const scrollToItem = (itemIndex: number) => {
    const ITEM_WIDTH = Dimensions.get("window").width / 3;
    if (scrollTabsRef.current) {
      const xOffset = itemIndex * ITEM_WIDTH; // Calculate the offset based on your item width
      scrollTabsRef.current.scrollTo({ x: xOffset, animated: true });
    }
  };
  const Logged_climate_action_Analytic = (item: any, value: any) => {
    const eventName = "logged_climate_action";
    const eventValues = {
      action_name: item?.name || "",
      recurring: item?.isRecurring,
      yes_or_no: value,
    };
    analyticsService.track({
      event: eventName,
      eventProperties: eventValues,
      userId: loggedInUserId,
    });

    AppsFlyer(`af_${eventName}`, {
      ...eventValues,
      ...{
        weekly_prize: LanguageTranslation(
          "REWARDS_PRIZE_DESCRIPTION",
          language
        ),
        action_reward_amount: item?.rewardAmount || "",
      },
    });
  };
  const closeNotificationModal = () => {
    setNotificationModal(false);
  };
  const handleTransitAction = async (item: any) => {
    setTransitData(item);
    let UserAction = null;
    if (item?.onBoardingCompleted === true) {
      item?.userActions?.map((data: any) => {
        if (data?.complete === false) {
          UserAction = data;
        }
      });
      Logged_climate_action_Analytic(item, "yes");
      setTransitLoading(true);
      setTransitModal(true);
      UpdatePlantBasedUserAction(UserAction, item);
    } else {
      Action_Tapped_Analytics(item);
      navigation.navigate("TransitOnBoarding", item);
    }
  };
  const handlePlantBased = async (item: any) => {
    let UserAction = null;
    if (item?.onBoardingCompleted === true) {
      item?.userActions?.map((data: any) => {
        if (data?.complete === false) {
          UserAction = data;
        }
      });
      Logged_climate_action_Analytic(item, "yes");
      setPlantBaseLoading(true);
      setPlantBasedData(item);
      setPlantBaseModal(true);
      UpdatePlantBasedUserAction(UserAction, item);
    } else {
      Action_Tapped_Analytics(item);
      navigation.navigate("PlantBasedOnboarding", item);
    }
  };

  const handlePlantBaseActionCompleteion = async (item: any) => {
    console.log(`handleTransitCompleteion`, item);
    Logged_climate_action_Analytic(item, "no");
    let dateIs = moment(new Date()).format("MM/DD/YYYY");
    await AsyncStorage.setItem("currentDate", dateIs);
    setPLantBaseActionCompleteion(true);
  };

  const handleTransitCompleteion = async (item: any) => {
    console.log(`handleTransitCompleteion`, item);
    Logged_climate_action_Analytic(item, "no");
    let dateIs = moment(new Date()).format("MM/DD/YYYY");
    await AsyncStorage.setItem("currentDateForTransit", dateIs);
    setTranitNoCompleteion(true);
  };

  const handleCompostCompleteion = async (item: any) => {
    Logged_climate_action_Analytic(item, "no");
    let dateIs = moment(new Date()).format("MM/DD/YYYY");
    await AsyncStorage.setItem("currentDateForCompost", dateIs);
    setCompostNoCompleteion(true);
  };

  const fetchCurrentDate = async () => {
    try {
      let dateIs = moment(new Date()).format("MM/DD/YYYY");
      const storedDate = await AsyncStorage.getItem("currentDate");
      const TranitDate = await AsyncStorage.getItem("currentDateForTransit");
      const CompostDate = await AsyncStorage.getItem("currentDateForCompost");
      if (storedDate == dateIs) {
        setPLantBaseActionCompleteion(true);
      } else {
        setPLantBaseActionCompleteion(false);
      }
      if (TranitDate == dateIs) {
        setTranitNoCompleteion(true);
      } else {
        setTranitNoCompleteion(false);
      }
      if (CompostDate == dateIs) {
        setCompostNoCompleteion(true);
      } else {
        setCompostNoCompleteion(false);
      }
    } catch (error) {}
  };

  useEffect(() => {
    if (isFocused) {
      setLoading(true);
      fetchCurrentDate();
      setLoading(false);
      if (route?.params?.openActionSheet) {
        setButtomSheetIndex(2);
        navigation.setParams({ openActionSheet: false });
      } else {
        setButtomSheetIndex(-1);
      }
    }
  }, [isFocused]);

  const UpdatePlantBasedUserAction = async (UserAction: any, item: any) => {
    let PlantBasedId = null;
    let dateIs = moment(new Date()).format("MM/DD/YYYY");
    if (UserAction === null) {
      await createCompostUserAction({
        variables: {
          trackId: item?.trackId,
          userId: loggedInUserId,
          actionId: item?.id,
        },
        client:apiClient2,
      }).then((res) => {
        PlantBasedId = res?.data?.upsertUserActionAndActionItem?.id;
      });
    }
    await updatePLantAndTransitUserAction({
      variables: {
        userActionId: UserAction?.id || PlantBasedId,
        actionCompleteDate: dateIs,
        complete:true,
      },
      client:apiClient2
    });
    callActions();
    updateSprouts();
    incrementStreak();
    getUserImpacts();
    setTransitLoading(false);
    setPlantBaseLoading(false);
  };

  const handleCompostedAction = async (item: any) => {
    setCompostData(item);
    setCompostLoading(true);
    
    if (item?.onBoardingCompleted===true) {
      let UserAction=null;
      item?.userActions?.map((data: any) => {
        if (data?.complete === false) {
          UserAction = data;
        }
      });
      Logged_climate_action_Analytic(item, "yes");
      await createAndUpdateCompostAction(UserAction,item);
      setMeTabModal(true);
      getUserNeighborhoodData();
      handleImpact(0);  
      updateImpact();
      callActions();
    } else {
      setCompost(item);
      Action_Tapped_Analytics(item);
      setCompostLoading(false);
      navigation.navigate("CompostOnboardingForkScreen");
    }
  };

  const renderSelectedTab = (selectedIndex?: number) => {
    switch (selectedIndex) {
      case 0:
        if (impacts.length >= 1) {
          return (
            <View>
              <ImpactTab />
            </View>
          );
        } else {
          return (
            <EmptyStateComponent
              headerText={LanguageTranslation(
                "HOME_YOUR_IMPACT_EMPTY_STATE_HEADER",
                language
              )}
              bodyText={LanguageTranslation(
                "HOME_YOUR_IMPACT_EMPTY_STATE_BODY",
                language
              )}
            />
          );
        }
      case 1:
        if (currentNeighborhood) {
          return <NeighborhoodTab userActionWeek={totalActionWeeks} />;
        } else {
          return <SelectNeighborhoodTab ref={textInput} />;
        }
      case 2:
        return (
          <View>
            <NeighborhoodLATab />
          </View>
        );
      default:
        return null;
    }
  };

  useEffect(() => {
    if (route?.params?.storybook) {
      setLoading(false);
    }
  }, []);

  const createAndUpdateCompostAction = async (UserAction:any,item:any) => {
    let UserActionId=null;
    if (UserAction === null) {
       await createCompostUserAction({
        variables: {
          trackId: item?.trackId,
          userId: loggedInUserId,
          actionId: item?.id,
        },
        client:apiClient2
      }).then((res) => {
        UserActionId = res?.data?.upsertUserActionAndActionItem?.id;
      });
    }
    let dateIs = moment(new Date()).format("MM/DD/YYYY");
      await updateCompostUserAction({
        variables: {
          userActionId: UserAction?.id || UserActionId,
          actionCompleteDate: dateIs,
          complete:true,
        },
        client:apiClient2
      });
    updateSprouts();
    incrementStreak();
    getUserImpacts();
    getCompostCount();
  };

  useFocusEffect(
    React.useCallback(() => {
      const onBackPress = () => {
        return true;
      };
      BackHandler.addEventListener("hardwareBackPress", onBackPress);
      return () => {
        BackHandler.removeEventListener("hardwareBackPress", onBackPress);
      };
    }, [])
  );

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      "keyboardDidShow",
      (event: any) => {
        if (textInput.current) {
          scrollToCurrentInput(textInput, event.endCoordinates.height);
        }
      }
    );
    return () => {
      keyboardDidShowListener.remove();
    };
  }, []);

  const scrollToCurrentInput = (
    inputRef: React.RefObject<TextInput>,
    keyboardHeight: number
  ) => {
    if (scrollRef.current) {
      const scrollRefHandle = findNodeHandle(scrollRef.current);

      if (inputRef.current && scrollRefHandle) {
        inputRef.current?.measureLayout(
          scrollRefHandle,
          (_, y) => {
            if (y - keyboardHeight < 0) {
              return;
            } else {
              const { height } = Dimensions.get("screen");
              const keyboardScreenY = keyboardHeight;
              let scrollOffsetY = y - keyboardScreenY + (height * 11) / 100;
              scrollRef.current?.scrollTo({
                x: 0,
                animated: true,
                y: scrollOffsetY,
              });
            }
          },
          () => {}
        );
      }
    }
  };

  const handleEWasteAction = (item: any) => {
    Action_Tapped_Analytics(item);
    setEWasteValue(item);
    if (item?.onBoardingCompleted) {
      navigation.navigate("EWasteActionScreen");
    } else {
      navigation.navigate("EWasteOnboardingForkScreen");
    }
  };

  const handleElectricityAction = (item: any) => {
    Action_Tapped_Analytics(item);
    setEnergyBillValue(item);
    if (item?.onBoardingCompleted) {
      navigation.navigate("OhmConnectStepsScreen");
    } else {
      navigation.navigate("OhmOnboarding1Screen");
    }
  };
  const handleTransitModal = () => {
    analyticsService.track({
      event: "MVP_nice_work_modal_left",
      userId: loggedInUserId,
      eventProperties: {
        action_name: TransitData?.name ?? "",
      },
    });
    setTransitModal(false);
  };
  const handlePlantModal = () => {
    analyticsService.track({
      event: "MVP_nice_work_modal_left",
      userId: loggedInUserId,
      eventProperties: {
        action_name: PlantBasedData?.name ?? "",
      },
    });
    setPlantBaseModal(false);
  };
  const handleCompostModal = (value?: any) => {
    setCompostLoading(false);
    analyticsService.track({
      event: "MVP_nice_work_modal_left",
      userId: loggedInUserId,
      eventProperties: {
        action_name: CompostData?.name ?? "",
      },
    });
    setMeTabModal(false);
    scrollRef.current?.scrollTo({
      y: 0,
      animated: true,
    });
  };

  const openButtomSheet = useCallback(() => {
    const eventName = "actions_viewed";
    const eventValues = {
      weekly_prize: LanguageTranslation("REWARDS_PRIZE_DESCRIPTION", language),
    };
    analyticsService.track({
      event: eventName,
      eventProperties: eventValues,
      userId: loggedInUserId,
    });
    AppsFlyer(`af_${eventName}`, eventValues);
    setButtomSheetIndex(2);
    bottomSheetRef.current?.expand();
  }, []);

  const snapPoints = useMemo(() => {
    if (isScreenHeightLessThan700) {
      return ["50%", "75%", "100%"];
    } else {
      return ["35%", "65%", "88%"];
    }
  }, [isScreenHeightLessThan700]);

  return (
    <View style={styles.main_container_CompostHome}>
      {!showTrackingTooltip && (loading || compostLoading ) ? (
        <ActivityIndicator
          color={Colors.boldGreenGround}
          size="small"
          style={{ flex: 1 }}
        />
      ) : (
        <View style={{ flex: 1 }}>
          <ScrollView
            style={[styles.mainScrollView]}
            showsVerticalScrollIndicator={false}
            ref={scrollRef}
            bounces={false}
          >
            <TrackImageComponent
              ImageTitle={LanguageTranslation("REWARDS_PRIZE_HEADER", language)}
              onInfoPress={() => {
                navigation.navigate("Reward");
              }}
              ImageBody={LanguageTranslation(
                "REWARDS_PRIZE_DESCRIPTION",
                language
              )}
              imageURL={require("../../../assets/images/TrackImage.png")}
              description={LanguageTranslation("HOME_SOCIAL_COUNTER", language)}
              filterdata={filteredData}
              compostCount={compostCount?.getCurrentActionWeek?.length}
              headerTextStyle={[
                isScreenHeightLessThan700
                  ? styles.featuredforsmallDevice
                  : styles.featured,
              ]}
            />
            <View
              style={[
                {
                  paddingHorizontal: 15,
                  paddingTop: 28,
                  paddingBottom: 10,
                  backgroundColor: Colors.white,
                },
                {
                  zIndex:
                    showTrackingTooltip && tooltipStep === TooltipStep.COMPOST
                      ? 2
                      : 0,
                },
              ]}
            >
              <LargePrimaryButton
                titleText={
                  LanguageTranslation("TRACK_ACTIONS_BUTTON", language) ||
                  "Track Actions"
                }
                onPress={openButtomSheet}
              />
            </View>
            <RenderTabs
              scrollTabsRef={scrollTabsRef}
              selectedItem={selectedItem}
              userNeighborhood={currentNeighborhood}
              handleItemClick={handleItemClick}
              neighborhoodText={LanguageTranslation(
                "HOME_NEIGHBORHOOD_IMPACT",
                language
              )}
              ImpactText={LanguageTranslation(
                "HOME_INDIVIDUAL_IMPACT",
                language
              )}
              LAText={LanguageTranslation("HOME_LA_IMPACT", language)}
            />
            <View style={{ marginVertical: 10 }}>
              {renderSelectedTab(selectedItem)}
            </View>
            {showTrackingTooltip && <TooltipOveraly style={{ bottom: 0 }} />}
          </ScrollView>
          <BottomSheet
            index={buttomSheetIndex}
            ref={bottomSheetRef}
            snapPoints={snapPoints}
            enablePanDownToClose={true}
          >
            <BottomSheetView
              style={{
                flex: 1,
              }}
            >
              <View style={{ paddingHorizontal: 20 }}>
                <TrackingActions
                  DailyActionData={recurringActions}
                  OnetimeData={nonRecurringActions}
                  TransitLoading={TransitLoading}
                  PlantLoading={PlantBaseLoading}
                  CompostLoading={CompostLoading}
                  DailyAction={LanguageTranslation(
                    "DAILY_ACTIONS_HEADER",
                    language
                  )}
                  OneTimeActionText={LanguageTranslation(
                    "ONE_TIME_ACTIONS_HEADER",
                    language
                  )}
                  onPressEWasteAction={handleEWasteAction}
                  OnPressOHMAction={handleElectricityAction}
                  onPressCompostAction={handleCompostedAction}
                  OnPressPlantBased={handlePlantBased}
                  OnpressTransitAction={handleTransitAction}
                  PlantBaseActionCompleteion={PlantBaseActionCompleteion}
                  TranitNoCompleteion={TranitNoCompleteion}
                  CompostNoCompleteion={CompostNoCompleteion}
                  handleTransitCompleteion={handleTransitCompleteion}
                  handleCompostCompleteion={handleCompostCompleteion}
                  handlePlantBaseActionCompleteion={
                    handlePlantBaseActionCompleteion
                  }
                  YesText={LanguageTranslation("YES_CAP", language)}
                  NoText={LanguageTranslation("NO_CAP", language)}
                />
              </View>
            </BottomSheetView>
          </BottomSheet>
        </View>
      )}
      <CompleteionModal
        loggedInUserId={loggedInUserId}
        meTabModal={meTabModal}
        handleCompostModal={handleCompostModal}
      />
      <CompleteionModal
        loggedInUserId={loggedInUserId}
        PlantBasedCompleteion={PlantBaseModal}
        handlePlantBasedModal={handlePlantModal}
      />
      <CompleteionModal
        loggedInUserId={loggedInUserId}
        TransitCompleteion={TransitModal}
        handleTransitModal={handleTransitModal}
      />
      <LogoutModal
        navigation={navigation}
        hide={closeNotificationModal}
        allow={() => notificationPrompt()}
        isVisible={notificationModal}
        homeScreen={true}
        setNotificationModal={setNotificationModal}
      />
    </View>
  );
};
export default TrackingHomeScreen;
