import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Animated,
  Dimensions,
  BackHandler,
  AppState,
  ScrollView,
  Keyboard,
  TextInput,
} from "react-native";
import { styles } from "./styles";
import { useRecoilValue, useSetRecoilState } from "recoil";
import { LanguageTranslation } from "utils/LanguageData";
import {
  EWasteCompletion,
  LanguageData,
  LoggedInUserEmail,
  LoggedInUserId,
  compostTrackExist,
  setDefaultTabKey,
  trackingState,
} from "services/state";
import Colors from "constants/Colors";
import CompostImpactModal from "components/CompostImpactModal";
import { analyticsService } from "services/analytics";
import global from "../../../services/global";
import { useLazyQuery, useMutation, useQuery } from "@apollo/client";
import {
  CREATE_COMPOST_UPDATE_USER_ACTION_WEEK,
  CREATE_COMPOST_USER_ACTION,
  CREATE_COMPOST_USER_ACTION_WEEK,
  FETCH_STREAK,
  GET_COMPOST_ACTION_COMPLETEION_COUNT,
  GET_COMPOST_TRACK_LIST,
  INCREMENT_STREAK,
  UPDATE_COMPOST_USER_ACTION,
} from "modules/Actions";
import {
  GET_IMPACT_BY_TAG,
  GET_USER_ACTION_COUNT,
  GET_USER_ACTION_WEEK_IMPACT,
} from "modules/Objects";
import moment from "moment";
import { ActivityIndicator } from "react-native-paper";

import NeighborhoodLATab from "./Tabs/NeighborhoodLATab";
import ImpactTab from "./Tabs/ImpactTab";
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
  useScrollToTop,
} from "@react-navigation/native";
import CompostMemberAvatars from "components/CompostMemberAvatars";
import Typography from "constants/Typography";
import { storageService } from "services/storage";
import { useNotifications } from "context/NotificationsProvider";
import { useAppState } from "hooks/useAppState";
import { useImpacts } from "context/ImpactProvider";
import useScreenHeight from "components/UserscreenHeight";
import TrackingActions from "./Component/TrackingActions";
import useTrackActions from "hooks/useTrackActions";

interface Props {
  navigation: any;
  route: any;
}

const CompostHomeScreen: React.FC<Props> = ({ navigation, route }) => {
  const language = useRecoilValue(LanguageData);
  const [selectedItem, setSelectedItem] = useState<number>(0);
  const [meTabModal, setMeTabModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [compostComplete, setCompostComplete] = useState(false);
  const [EWasteComplete, setEWasteComplete] = useState(false);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const scrollTabsRef = useRef<ScrollView>(null);
  const [notificationModal, setNotificationModal] = useState(false);
  const [CompostLoading, setCompostLoading] = useState(false);
  const getDefaultTab = useRecoilValue(setDefaultTabKey);
  const EWasteActionCompletion = useRecoilValue(EWasteCompletion);
  const setEWasteCompletion = useSetRecoilState(EWasteCompletion);
  const setDefaultTab = useSetRecoilState(setDefaultTabKey);
  const scrollRef = useRef<ScrollView>(null);
  const textInput = useRef<TextInput>(null);
  const { initCustomerIO, checkPushPermission } = useNotifications();
  const isFocused = useIsFocused();
  const { getUserImpacts } = useImpacts();
  const setTrackingState = useSetRecoilState(trackingState);
  const { tryShowTrackingTooltip, tryHideTrackingTooltip } = useUserSettings();

  useScrollToTop(scrollRef);
  const [createCompostUserActionWeek] = useMutation(
    CREATE_COMPOST_USER_ACTION_WEEK
  );
  const [updateCompostUserActionWeek] = useMutation(
    CREATE_COMPOST_UPDATE_USER_ACTION_WEEK
  );
  const loggedInUserEmail = useRecoilValue(LoggedInUserEmail);
  const [createCompostUserAction] = useMutation(CREATE_COMPOST_USER_ACTION);
  const [updateCompostUserAction] = useMutation(UPDATE_COMPOST_USER_ACTION);

  const [actionHeight] = useState(new Animated.Value(233));
  const [actionWidth] = useState(new Animated.Value(233));
  const [filteredData, setFilteredData] = useState([]);
  const [impactList, setImpactList] = useState(0);
  const isScreenHeightLessThan700 = useScreenHeight();
  const { updateSprouts, fetchStreak, incrementStreak } = useSprouts();
  const {
    currentNeighborhood,
    totalActionWeeks,
    updateImpact,
    getUserNeighborhoodData,
  } = useUserSettings();
  const appState = useRef(AppState.currentState);
  const {
    loadMVPCompostTrack,
    mvpTrackData,
    ewasteAction,
    eWasteUserActionExist,
    eWasteUserAction,
    mvpTrackExists,
    compostUserAction,
    compostUserActionExist,
    compostUserActionWeek,
    mvpCompostAction,
    isLoading
  } = useTrackActions();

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

  useEffect(() => {
    if (mvpTrackData?.tracks?.nodes?.length > 0) {
      const result = mvpTrackData?.tracks?.nodes[0]?.trackActions?.nodes.find(
        (item: any) => item?.dataTags && item?.dataTags?.includes("E-waste MVP")
      );
      if (
        result?.action?.userActions?.nodes?.length > 0 &&
        result?.action?.userActions?.nodes[0]?.complete === true
      ) {
        setEWasteComplete(true);
      }
      setImpactList(
        parseInt(
          mvpTrackData?.tracks?.nodes[0]?.trackActions?.nodes[0]?.action
            ?.userActionWeeks?.nodes[0]?.actionWeeks
        )
      );
    }
  }, [mvpTrackData]);

  const callCompostTrack = () => {
    if (loggedInUserId) {
      loadMVPCompostTrack(loggedInUserId);
    }
  };

  useEffect(() => {
    getUserNeighborhoodData();
    callCompostTrack();
  }, []);

  useEffect(() => {
    const subscription = AppState.addEventListener(
      "change",
      async (nextAppState) => {
        if (
          appState.current.match(/inactive|background/) &&
          nextAppState === "active"
        ) {
          const compostMVP: any = await storageService.getCompostMVP();
          if (compostMVP) {
            callCompostTrack();
          }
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
  const { data: userData, loading: userDataLLoading } = useQuery(
    CURRENT_USER_DISPLAY_NAME,
    {
      fetchPolicy: "no-cache",
    }
  );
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

  useEffect(() => {
    (async () => {
      if (!global.onBoardingNotification) {
        if (userData && !userDataLLoading && loggedInUserId) {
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
    } catch (error) { }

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

  function actionAnimateZoomIn(terminator: any) {
    if (terminator) {
      clearTimeout(global.actionZoomInTimeout);
    } else {
      Animated.timing(actionHeight, {
        toValue: 253,
        duration: 1500,
        useNativeDriver: false,
      }).start();
      Animated.timing(actionWidth, {
        toValue: 253,
        duration: 1500,
        useNativeDriver: false,
      }).start();
      global.actionZoomInTimeout = setTimeout(function () {
        actionAnimateZoomOut(false);
      }, 3000);
    }
  }

  function actionAnimateZoomOut(terminator: any) {
    if (terminator) {
      clearTimeout(global.actionZoomOutTimeout);
    } else {
      Animated.timing(actionHeight, {
        toValue: 233,
        duration: 1500,
        useNativeDriver: false,
      }).start();
      Animated.timing(actionWidth, {
        toValue: 233,
        duration: 1500,
        useNativeDriver: false,
      }).start();
      global.actionZoomOutTimeout = setTimeout(function () {
        actionAnimateZoomIn(false);
      }, 3000);
    }
  }

  useEffect(() => {
    if (!compostComplete) {
      actionAnimateZoomIn(false);
    } else {
      actionAnimateZoomOut(true);
      actionAnimateZoomIn(true);
    }
  }, [compostComplete]);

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

  const scrollToItem = (itemIndex: number) => {
    const items = getTabs(currentNeighborhood);
    const ITEM_WIDTH = Dimensions.get("window").width / items.length;
    if (scrollTabsRef.current) {
      const xOffset = itemIndex * ITEM_WIDTH; // Calculate the offset based on your item width
      scrollTabsRef.current.scrollTo({ x: xOffset, animated: true });
    }
  };

  const closeCompostImpactModal = () => {
    setMeTabModal(false);
  };

  const closeNotificationModal = () => {
    setNotificationModal(false);
  };

  const handleCompostedAction = async () => {
    setCompostLoading(true)
    analyticsService.track({
      event: "clicked_compost_action",
      userId: loggedInUserId,
    });

    if (compostUserAction && (!compostUserAction?.complete || compostUserAction?.complete)) {
      await createAndUpdateCompostAction();
      analyticsService.track({
        event: "MVP_homescreen_log_action_clicked",
        userId: loggedInUserId,
      });

      updateSprouts();
      getUserNeighborhoodData();
      setMeTabModal(true);
      handleItemClick(0);
      updateImpact();
      incrementStreak();
      getUserImpacts();
      callCompostTrack();
    } else {
      setTrackingState({
        mvpTrackId: mvpTrackData?.tracks?.nodes[0]?.id,
        mvpCompostAction: mvpCompostAction,
        compostUserAction: compostUserAction,
        mvpTrackExists: mvpTrackExists
      });
      setCompostLoading(false)
      navigation.navigate("CompostOnboardingForkScreen");
    }
  };

  const getTabs = useCallback((userNeighborhood: string) => {
    const neighborhoodTab = userNeighborhood
      ? { id: 1, text: userNeighborhood }
      : { id: 1, translationText: "HOME_NEIGHBORHOOD_TAB" };

    return [
      { id: 0, translationText: "HOME_YOUR_IMPACT_TAB" },
      neighborhoodTab,
      { id: 2, translationText: "HOME_LA_TAB" },
    ];
  }, []);

  const parseHeaderText = useCallback((text?: string) => {
    if (!text) return text;

    return text.length < 23 ? text : `${text?.substring(0, 22)}...`;
  }, []);

  const renderTabs = (selectedItem: number, userNeighborhood: string) => {
    const items = getTabs(userNeighborhood);

    return (
      <View
        style={{
          paddingEnd: 22,
          paddingStart: 10,
          flexDirection: "row",
        }}
      >
        {items.map((item) => {
          const title = item.translationText
            ? LanguageTranslation(item.translationText, language)
            : parseHeaderText(item?.text) ?? "Tab name missing";
          return (
            <TouchableOpacity
              key={item.id}
              onPress={() => handleItemClick(item.id)}
              style={[
                styles.item,
                selectedItem === item.id && styles.selectedItem,
                { paddingRight: item?.id === 3 ? 30 : 16 },
              ]}
            >
              <Text
                numberOfLines={1}
                ellipsizeMode="tail"
                style={[
                  styles.itemText,
                  { opacity: selectedItem === item?.id ? 1 : 0.5 },
                ]}
              >
                {title}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    );
  };

  const renderSelectedTab = (selectedIndex?: number) => {
    switch (selectedIndex) {
      case 0:
        if (impactList >= 0) {
          return (
            <View>
              <ImpactTab />
            </View>
          );
        } else {
          return (
            <View style={{ flex: 1 }}>
              <View style={[styles.mainContainer, { height: 324 }]}>
                <View style={styles.ImageContainer}>
                  <Image
                    style={styles.Image}
                    source={require("../../../assets/images/PottedPlant.png")}
                  />
                </View>
                <View style={{ marginTop: 30 }}>
                  <Text style={styles.first_card}>
                    {LanguageTranslation(
                      "HOME_YOUR_IMPACT_EMPTY_STATE_HEADER",
                      language
                    )}
                  </Text>
                  <Text style={styles.first_card_text_1}>
                    {LanguageTranslation(
                      "HOME_YOUR_IMPACT_EMPTY_STATE_BODY",
                      language
                    )}
                  </Text>
                </View>
              </View>
            </View>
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
    if (!isLoading) {
      if (!mvpTrackExists || !compostUserAction) {
        setLoading(false);
        return
      } else if (compostUserAction) {
        let currentDate = moment(new Date()).startOf("day");
        const firstTrackActionUserAction = compostUserAction;
        let actionCompletionDate = undefined;
        if (compostUserAction?.actionCompleteDate) {
          actionCompletionDate = moment(
            firstTrackActionUserAction?.actionCompleteDate,
            "MM/DD/YYYY"
          );
        }
        setCompostComplete(true);
        if (
          actionCompletionDate === undefined ||
          actionCompletionDate.isBefore(currentDate)
        ) {
          setCompostComplete(false);
        }
        setLoading(false);
      }
    }
  }, [compostUserAction, isLoading]);

  useEffect(() => {
    if (route?.params?.storybook) {
      setLoading(false);
    }
  }, []);

  function getPreviousMonday() {
    var date = new Date();
    var day = date.getDay();
    var prevMonday = new Date();
    if (date.getDay() == 0) {
      prevMonday.setDate(date.getDate() - 7);
    } else {
      prevMonday.setDate(date.getDate() - (day - 1));
    }
    return prevMonday;
  }

  const createAndUpdateCompostAction = async () => {
    let compostId = compostUserAction?.id;
    if (compostUserAction?.complete) {
      const createActionResult = await createCompostUserAction({
        variables: {
          trackId: compostUserAction?.track?.id,
          userId: loggedInUserId,
          actionId: compostUserAction?.actionId,
        },
        refetchQueries: [
          GET_COMPOST_ACTION_COMPLETEION_COUNT,
          GET_COMPOST_TRACK_LIST,
          GET_USER_ACTION_WEEK_IMPACT,
        ],
      });
      compostId = createActionResult?.data?.createUserAction?.userAction?.id
    }

    if (compostId) {
      let dateIs = moment(new Date()).format("MM/DD/YYYY");
      if (compostUserActionWeek?.length <= 0) {
        let dayIs = new Date().getDay();
        dateIs = moment(getPreviousMonday()).format("MM/DD/YYYY");
        if (dayIs == 1) {
          dateIs = moment(new Date()).format("MM/DD/YYYY");
        }
        await createCompostUserActionWeek({
          variables: {
            trackId: mvpTrackData?.tracks?.nodes[0]?.id,
            userId: loggedInUserId,
            actionWeeks: 1,
            lastActionCompletionWeek: dateIs,
            actionId: compostUserAction?.actionId,
          },
        });
        getCompostCount();
      }
      dateIs = moment(new Date()).format("MM/DD/YYYY");
      await updateCompostUserAction({
        variables: {
          userActionId: compostId,
          actionCompleteDate: dateIs,
        },
        refetchQueries: [
          GET_COMPOST_TRACK_LIST,
          GET_COMPOST_ACTION_COMPLETEION_COUNT,
          GET_USER_ACTION_WEEK_IMPACT,
          GET_USER_ACTION_COUNT,
          INCREMENT_STREAK,
          FETCH_STREAK
        ],
      });
      let actionWeekIs = compostUserActionWeek?.lastActionCompletionWeek || compostUserActionWeek[0]?.lastActionCompletionWeek
      let lastActionWeekDate = new Date(actionWeekIs);
      let currentDate = new Date();
      const timeDifferenceMs =

        currentDate.getTime() - lastActionWeekDate.getTime();
      const daysDifference = Math.floor(
        timeDifferenceMs / (1000 * 60 * 60 * 24)
      );

      if (daysDifference >= 7) {
        let dayIs = new Date().getDay();
        let dateForMonday = moment(getPreviousMonday()).format("MM/DD/YYYY");
        if (dayIs == 1) {
          dateForMonday = moment(new Date()).format("MM/DD/YYYY");
        }
        let actionWeekIs = 0;
        let actionWeeks = compostUserActionWeek?.actionWeeks || compostUserActionWeek[0]?.actionWeeks
        if (
          actionWeeks === null
        ) {
          actionWeekIs = 1;
        } else {
          actionWeekIs = parseInt(actionWeeks) + 1;
        }

        await updateCompostUserActionWeek({
          variables: {
            userActionWeekId: compostUserActionWeek?.id || compostUserActionWeek[0]?.id,
            actionWeek: actionWeekIs,
            lastActionCompletionWeek: dateForMonday,
          },
          refetchQueries: [
            GET_COMPOST_TRACK_LIST,
            GET_COMPOST_ACTION_COMPLETEION_COUNT,
            GET_USER_ACTION_WEEK_IMPACT,
          ],
        });
      }
    }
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
    if (inputRef.current && scrollRef.current) {
      inputRef.current?.measureLayout(
        scrollRef.current,
        (x, y) => {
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
        () => { }
      );
    }
  };

  const handleEWasteAction = () => {
    analyticsService.track({
      event: "clicked_ewaste_action",
      userId: loggedInUserId,
    });

    setTrackingState({
      mvpTrackId: mvpTrackData?.tracks?.nodes[0]?.id,
      eWasteActionId: ewasteAction?.actionId,
      eWasteUserActionid: eWasteUserAction?.id,
      eWasteUserAction: eWasteUserAction,
      eWasteUserActionExists: eWasteUserActionExist,
      mvpTrackExists: mvpTrackExists
    });

    if (eWasteUserActionExist) {
      navigation.navigate("EWasteActionScreen");
    } else {
      navigation.navigate("EWasteOnboardingForkScreen");
    }
  };

  const handleCompostModal = (value?: any) => {
    setCompostLoading(false)
    analyticsService.track({
      event: "MVP_nice_work_modal_left",
      userId: loggedInUserId,
    });
    setCompostComplete(value);
    setMeTabModal(false);
    handleItemClick(0);
    scrollRef.current?.scrollTo({
      y: 0,
      animated: true,
    });
  };

  const closeEWasteModal=()=>{
    analyticsService.track({
      event: "closed_ewaste_nice_work_modal",
      userId: loggedInUserId,
    });
    setEWasteCompletion(false);
  }

  return (
    <View style={styles.main_container_CompostHome}>
      {loading ? (
        <ActivityIndicator
          color={Colors.boldGreenGround}
          size="small"
          style={{ flex: 1 }}
        />
      ) : (
        <View style={{ flex: 1 }}>
          <ScrollView
            style={styles.mainScrollView}
            showsVerticalScrollIndicator={false}
            ref={scrollRef}
          >
            <View style={{ height: isScreenHeightLessThan700 ? 295 : 310 }}>
              <TrackingActions
              CompostLoading={CompostLoading}
                CompostActionHeading={LanguageTranslation(
                  "TRACK_TAB_HEADER",
                  language
                )}
                CompostCompleteionText={LanguageTranslation("TRACK_COMPOST_BUTTON_COMPLETED", language)}
                CompostCompleteionText2={LanguageTranslation("TRACK_COMPOST_SPROUTS_COMPLETED", language)}
                EWasteCompleteionText={LanguageTranslation("TRACK_EWASTE_BUTTON_COMPLETED", language)}
                EWasteCompleteionText2={LanguageTranslation("TRACK_EWASTE_SPROUTS_COMPLETED", language)}
                onPressCompostAction={handleCompostedAction}
                trackingComplete={compostComplete}
                onPressEWasteAction={handleEWasteAction}
                EWasteComplete={EWasteComplete}
                titleCompostText={
                  LanguageTranslation("TRACK_COMPOST_BUTTON", language)
                }
                descriptionCompostText={LanguageTranslation("TRACK_COMPOST_SPROUT", language)}
                titleEWasteText={LanguageTranslation("TRACK_EWASTE_BUTTON", language)}
                descriptionEWasteText={
                  LanguageTranslation("TRACK_EWASTE_SPROUTS", language)}
              />
              <View style={styles.weeklyLoggedText}>
                <CompostMemberAvatars
                  members={filteredData}
                  totalMembers={compostCount?.getCurrentActionWeek?.length}
                  imageSize={24}
                  imageRadius={30}
                  descriptionStyle={[
                    Typography.Beta_terms_condition,
                    {
                      color: Colors.primaryGround900,
                      opacity: 0.6,
                    },
                  ]}
                />
                <Text style={styles.component_text}>
                  {LanguageTranslation("MVP_SOCIAL_PROOF_COUNTER", language) ||
                    "Angelenos have been logged this week"}
                </Text>
              </View>
            </View>
            <View>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={[styles.scrollView]}
                ref={scrollTabsRef}
              >
                <View
                  style={{
                    paddingEnd: 22,
                    paddingStart: 10,
                    flexDirection: "row",
                  }}
                >
                  {renderTabs(selectedItem, currentNeighborhood)}
                </View>
              </ScrollView>
              <View style={styles.underline}></View>
            </View>
            <View style={{ marginVertical: 10 }}>
              {renderSelectedTab(selectedItem)}
            </View>
          </ScrollView>
        </View>
      )}
      <CompostImpactModal
        hide={closeEWasteModal}
        isVisible={EWasteActionCompletion}
        onButtonPress={() => {
          closeEWasteModal()
        }}
        userId={loggedInUserId}
        header={LanguageTranslation("EWASTE_NICE_WORK", language)}
        description={LanguageTranslation("EWASTE_NICE_WORK_BODY", language)}
        buttonText={LanguageTranslation("EWASTE_NICE_WORK_CTA", language)}
        streakText={LanguageTranslation("MVP_STREAK_COUNTER", language)}
        rewardText={LanguageTranslation("EWASTE_SPROUT_VALUE", language)}
        eWasteCompleteion={EWasteActionCompletion}
      />
      <CompostImpactModal
        hide={closeCompostImpactModal}
        isVisible={meTabModal}
        onButtonPress={(value: any) => {
          handleCompostModal(value);
        }}
        userId={loggedInUserId}
        shareText={LanguageTranslation("MVP_IMPACT_SHARE", language)}
        header={LanguageTranslation("REWARDS_SHEET_HEADER", language)}
        description={LanguageTranslation("REWARDS_SHEET_BODY", language)}
        buttonText={LanguageTranslation("REWARDS_SHEET_CTA", language)}
        streakText={LanguageTranslation("MVP_STREAK_COUNTER", language)}
        rewardText={LanguageTranslation("COMPOST_SPROUT_VALUE", language)}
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
export default CompostHomeScreen;
