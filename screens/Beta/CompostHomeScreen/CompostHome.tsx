import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Animated,
  Platform,
  Dimensions,
  BackHandler,
  AppState,
  ScrollView,
  Keyboard,
  TextInput,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as Notifications from "expo-notifications";
import { styles } from "./styles";
import { useRecoilValue, useSetRecoilState } from "recoil";
import { LanguageTranslation } from "utils/LanguageData";
import {
  LanguageData,
  LoggedInUserEmail,
  LoggedInUserId,
  setDefaultTabKey,
} from "services/state";
import CompostHeader from "components/CompostHeader";
import Colors from "constants/Colors";
import CompostImpactModal from "components/CompostImpactModal";
import { analyticsService } from "services/analytics";
import global from "../../../services/global";
import SproutsHeader from "components/SproutsHeader";
import { useLazyQuery, useMutation, useQuery } from "@apollo/client";
import {
  CREATE_COMPOST_UPDATE_USER_ACTION_WEEK,
  CREATE_COMPOST_USER_ACTION,
  CREATE_COMPOST_USER_ACTION_WEEK,
  GET_COMPOST_ACTION_COMPLETEION_COUNT,
  GET_COMPOST_TRACK_LIST,
  UPDATE_COMPOST_USER_ACTION,
} from "modules/Actions";
import moment from "moment";
import { ActivityIndicator } from "react-native-paper";

import MenuIconHeader from "components/MenuIconHeader";
import NeighborhoodLATab from "./Tabs/NeighborhoodLATab";
import ImpactTab from "./Tabs/ImpactTab";
import NeighborhoodTab from "./Tabs/NeighborhoodTab";
import SelectNeighborhoodTab from "./Tabs/SelectNeighborhoodTab";

import { apiClient2 } from "services/api";
import AsyncStorage from "@react-native-async-storage/async-storage";
import LogoutModal from "components/LogoutModal";
import { useSegment } from "hooks/useSegment";
import {
  CioLogLevel,
  CustomerIO,
  CustomerIOEnv,
  CustomerioConfig,
  Region,
} from "customerio-reactnative";
import LogRocket from "@logrocket/react-native";
import { CURRENT_USER_DISPLAY_NAME } from "modules/Auth";
import { useSprouts } from "context/SproutsProvider";
import { useDelayedMountHook } from "utils/hooks";
import CompostAction from "./Component/CompostAction";
import PostCompostMessage from "./Component/PostCompostMessage";
import { useUserSettings } from "context/UserProvider";
import { useFocusEffect, useScrollToTop } from "@react-navigation/native";
import CompostMemberAvatars from "components/CompostMemberAvatars";
import Typography from "constants/Typography";
import { storageService } from "services/storage";
import Config from "react-native-config";
import { TouchableHighlight } from "react-native-gesture-handler";

interface Props {
  navigation: any;
  route: any;
}

const CompostHomeScreen: React.FC<Props> = ({ navigation }) => {
  const language = useRecoilValue(LanguageData);
  const [selectedItem, setSelectedItem] = useState<number>(0);
  const [meTabModal, setMeTabModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [compostComplete, setCompostComplete] = useState(false);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const scrollTabsRef = useRef<ScrollView>(null);
  const [notificationModal, setNotificationModal] = useState(false);
  const getDefaultTab = useRecoilValue(setDefaultTabKey);
  const setDefaultTab = useSetRecoilState(setDefaultTabKey);
  const scrollRef = useRef<ScrollView>(null);
  const textInput = useRef<TextInput>(null);

  useScrollToTop(scrollRef);

  useEffect(() => {
    if (getDefaultTab) {
      setDefaultTab(false);
      setSelectedItem(0);
      scrollToItem(0);
    }
  }, [getDefaultTab]);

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
  const { updateSprouts, fetchStreak, incrementStreak } = useSprouts();
  const {
    checkCompostTooltip,
    currentNeighborhood,
    totalActionWeeks,
    updateImpact,
    getUserNeighborhoodData,
  } = useUserSettings();
  const appState = useRef(AppState.currentState);

  const [getCompostTrackList, { data: compostTrack }] = useLazyQuery(
    GET_COMPOST_TRACK_LIST,
    {
      fetchPolicy: "network-only",
    }
  );

  useEffect(() => {
    fetchStreak();
  }, []);

  useEffect(() => {
    if (compostTrack?.tracks?.nodes?.length > 0) {
      setImpactList(
        parseInt(
          compostTrack?.tracks?.nodes[0]?.trackActions?.nodes[0]?.action
            ?.userActionWeeks?.nodes[0]?.actionWeeks
        )
      );
    }
  }, [compostTrack]);

  const callCompostTrack = () => {
    getCompostTrackList({
      variables: {
        userId: loggedInUserId,
        datatag: "compost-mvp",
      },
    });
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

  const [getCompostCount, { data: compostCount, loading: compostLoading }] = useLazyQuery(
    GET_COMPOST_ACTION_COMPLETEION_COUNT,
    {
      client: apiClient2,
      fetchPolicy: "no-cache",
    }
  );
  const { data: userData, loading: userDataLLoading } = useQuery(
    CURRENT_USER_DISPLAY_NAME,
    {
      fetchPolicy: "no-cache",
    }
  );

  // useEffect(() => {
  //   const customerData = new CustomerioConfig();
  //   customerData.logLevel = CioLogLevel.debug;
  //   customerData.enableInApp = true;
  //   customerData.autoTrackPushEvents = true;
  //   // In-app messages are optional and disabled by default
  //   // To enable in-app messages, set enableInApp to true
  //   const prod = Config.ENVIRONMENT === "production";
  //   const env = new CustomerIOEnv();
  //   env.siteId = prod ? "01e91161697458b438a4" : "e8cfabc7aa17cee5d32e";
  //   env.apiKey = prod ? "c1848adad406f59e911b" : "5d40d47bcddf573c336d";
  //   env.region = Region.US;

  //   CustomerIO.initialize(env, customerData);
  // }, []);

  // we need to delay requesting push permission a bit
  // otherwise it will freeze the screen transition
  useDelayedMountHook(() => {
    (async () => {
      const userInfo = await AsyncStorage.getItem("USER_INFO");
      if (global.onBoardingNotification) {
        if (userInfo === "defaultUser" && userInfo) {
          return;
        } else {
          if (Platform.OS === "android") {
            let permission = await Notifications.getPermissionsAsync();
            if (permission.status !== "granted") {
              permission = await Notifications.requestPermissionsAsync();
            }
            if (permission.status !== "granted") {
              setNotificationModal(true);
            } else {
              pushDeviceToken(permission);
            }

            checkCompostTooltip();
          } else {
            notificationPrompt();
          }
        }
      } else {
        checkCompostTooltip();
      }
    })();
  });

  useEffect(() => {
    (async () => {
      if (!global.onBoardingNotification) {
        if (userData && !userDataLLoading) {
          LogRocket.identify(loggedInUserId, {
            name: userData?.getCurrentUser?.userSetting?.firstName,
            email: loggedInUserEmail,
          });
        }
      }
    })();
  }, [userData]);

  useEffect(() => {
    (async () => {
      getCompostCount()
      let permission = await Notifications?.getPermissionsAsync();
      let asyncPermission = await AsyncStorage.getItem(
        "notification_permission"
      );
      if (permission?.status === "granted" && asyncPermission !== "granted") {
        await AsyncStorage.setItem(
          "notification_permission",
          permission?.status
        );
        pushDeviceToken(permission);
      }
    })();
  }, []);

  const notificationPrompt = async () => {
    let permission: any;
    try {
      permission = await Notifications?.requestPermissionsAsync();
      if (permission?.status !== "granted") {
        await AsyncStorage.setItem(
          "notification_permission",
          permission?.status
        );
      }
      pushDeviceToken(permission);
    } catch (error) {}

    checkCompostTooltip();
  };

  const { Segment } = useSegment();

  const pushDeviceToken = async (permission: any) => {
    let token: any = "";
    let platform: any = Platform.OS;
    global.onBoardingNotification = false;
    if (permission?.status === "granted") {
      analyticsService.track({
        event: "notification_settings",
        eventProperties: {
          notifications_settings: "yes",
        },
        userId: loggedInUserId,
      });

      analyticsService.setMxpanelUserProfile({
        notifications_settings: "yes",
      });
      analyticsService.setCioUserProfile(loggedInUserId, {
        notifications_settings: "yes",
        email: loggedInUserEmail,
      });
    } else if (permission?.status === "denied") {
      analyticsService.track({
        event: "notification_settings",
        eventProperties: {
          notifications_settings: "no",
        },
        userId: loggedInUserId,
      });

      analyticsService.setMxpanelUserProfile({
        notifications_settings: "no",
      });
      analyticsService.setCioUserProfile(loggedInUserId, {
        notifications_settings: "no",
        email: loggedInUserEmail,
      });
    }
    if (!__DEV__) {
      try {
        token = (await Notifications?.getDevicePushTokenAsync()).data;
        if (token) {
          if (permission?.status === "granted") {
            CustomerIO.identify(loggedInUserEmail, {});
            CustomerIO.registerDeviceToken(token);
            analyticsService.setCioUserProfile(loggedInUserId, {
              push_token: token || "",
              email: loggedInUserEmail,
            });
            analyticsService.setMxpanelUserProfile({
              push_token: token || "",
            });
            if (token !== "") {
              if (token !== "") {
                Segment?.cio?.addDevice(loggedInUserId, token, platform, {
                  primary: true,
                });
              }
            }
          } else if (permission?.status === "denied") {
            analyticsService.setCioUserProfile(loggedInUserId, {
              push_token: token || "",
              email: loggedInUserEmail,
            });
            analyticsService.setMxpanelUserProfile({
              push_token: token || "",
            });
          }
        }
      } catch (error) {}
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
        if (
          indexCount <= 2 &&
          item?.user?.profilePicture === null &&
          filteredData.length === 0
        ) {
          filteredDataCount.push({ ...item.user });
          indexCount++;
        }
      });
      setFilteredData(filteredDataCount);
    }
  }, [!compostLoading]);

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
    await createAndUpdateCompostAction();
    analyticsService.track({
      event: "MVP_homescreen_log_action_clicked",
      userId: loggedInUserId,
    });

    updateSprouts();

    setMeTabModal(true);
    handleItemClick(0);
    updateImpact();
    incrementStreak();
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

  const renderTabs = useCallback(
    (selectedItem: number, userNeighborhood: string) => {
      const items = getTabs(userNeighborhood);

      return (
        <View
          style={{
            paddingEnd: 22,
            paddingStart: 10,
            flexDirection: "row",
          }}
        >
          {items.map((item) => (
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
                {item.translationText
                  ? LanguageTranslation(item.translationText, language)
                  : parseHeaderText(item?.text) ?? "Tab name missing"}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      );
    },
    [selectedItem]
  );

  const renderSelectedTab = (selectedIndex?: number) => {
    switch (selectedIndex) {
      case 0:
        if (impactList >= 0) {
          return (
            <View>
              <ImpactTab userActionWeek={impactList} />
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
    if (compostTrack?.tracks?.nodes?.length > 0) {
      let currentDate = moment(new Date()).format("MM/DD/YYYY");
      const actionCompletionDate = moment(
        compostTrack?.tracks?.nodes[0]?.trackActions?.nodes[0]?.action
          ?.userActions?.nodes[0]?.actionCompleteDate
      ).format("MM/DD/YYYY");
      setCompostComplete(true);
      if (
        actionCompletionDate < currentDate ||
        compostTrack?.tracks?.nodes[0]?.trackActions?.nodes[0]?.action
          ?.userActions?.nodes[0]?.actionCompleteDate === undefined
      ) {
        setCompostComplete(false);
      }
      setLoading(false);
    }
  }, [compostTrack]);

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
    const createActionResult = await createCompostUserAction({
      variables: {
        trackId: compostTrack?.tracks?.nodes[0]?.id,
        userId: loggedInUserId,
        actionId:
          compostTrack?.tracks?.nodes[0]?.trackActions?.nodes[0]?.actionId,
      },
    refetchQueries: [{ query: GET_COMPOST_ACTION_COMPLETEION_COUNT }],
    });
    getCompostCount();
    if (createActionResult?.data?.createUserAction?.userAction?.id) {
      let dateIs = moment(new Date()).format("MM/DD/YYYY");
      if (
        compostTrack?.tracks?.nodes[0]?.trackActions?.nodes[0]?.action
          ?.userActionWeeks?.nodes?.length <= 0
      ) {
        let dayIs = new Date().getDay();
        dateIs = moment(getPreviousMonday()).format("MM/DD/YYYY");
        if (dayIs == 1) {
          dateIs = moment(new Date()).format("MM/DD/YYYY");
        }
        await createCompostUserActionWeek({
          variables: {
            trackId: compostTrack?.tracks?.nodes[0]?.id,
            userId: loggedInUserId,
            actionWeeks: 1,
            lastActionCompletionWeek: dateIs,
            actionId:
              compostTrack?.tracks?.nodes[0]?.trackActions?.nodes[0]?.actionId,
          },
        });
        getCompostCount();
      }
      dateIs = moment(new Date()).format("MM/DD/YYYY");
      await updateCompostUserAction({
        variables: {
          userActionId:
            createActionResult?.data?.createUserAction?.userAction?.id,
          actionCompleteDate: dateIs,
        },
        refetchQueries: [
          GET_COMPOST_TRACK_LIST,
          GET_COMPOST_ACTION_COMPLETEION_COUNT,
        ],
      });
      getCompostCount();
      let lastActionWeekDate = new Date(
        compostTrack?.tracks?.nodes[0]?.trackActions?.nodes[0]?.action?.userActionWeeks?.nodes[0]?.lastActionCompletionWeek
      );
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
        if (
          compostTrack?.tracks?.nodes[0]?.trackActions?.nodes[0]?.action
            ?.userActionWeeks?.nodes[0]?.actionWeeks === null
        ) {
          actionWeekIs = 1;
        } else {
          actionWeekIs =
            parseInt(
              compostTrack?.tracks?.nodes[0]?.trackActions?.nodes[0]?.action
                ?.userActionWeeks?.nodes[0]?.actionWeeks
            ) + 1;
        }
        await updateCompostUserActionWeek({
          variables: {
            userActionWeekId:
              compostTrack?.tracks?.nodes[0]?.trackActions?.nodes[0]?.action
                ?.userActionWeeks?.nodes[0]?.id,
            actionWeek: actionWeekIs,
            lastActionCompletionWeek: dateForMonday,
          },
          refetchQueries: [
            GET_COMPOST_TRACK_LIST,
            GET_COMPOST_ACTION_COMPLETEION_COUNT,
          ],
        });
        getCompostCount();
      }
    }
  };

  const handleNavigation = () => {
    navigation.navigate("CompostHomeDrawer");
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

  const handleSprouts = () => {
    analyticsService.track({
      event: "clicked_sprouts",
      userId: loggedInUserId,
    });
    navigation.navigate("Reward");
  };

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
        () => {}
      );
    }
  };
  return (
    <SafeAreaView
      style={styles.main_container_fork3}
      edges={["top", "left", "right"]}
    >
      {loading ? (
        <ActivityIndicator
          color={Colors.boldGreenGround}
          size="small"
          style={{ flex: 1 }}
        />
      ) : (
        <View style={{ flex: 1 }}>
          <CompostHeader
            leftAction={<MenuIconHeader onPress={handleNavigation} />}
            rightAction={<SproutsHeader onPress={handleSprouts} />}
          />
          <ScrollView
            style={styles.mainScrollView}
            showsVerticalScrollIndicator={false}
            ref={scrollRef}
          >
            <View style={{ height: 390 }}>
              {compostComplete === false ? (
                <TouchableOpacity style={{ height: "100%" }}>
                  <Text style={styles.featured}>
                    {LanguageTranslation("HOME_HEADER", language) ||
                      "Action for you in"}
                  </Text>
                  <CompostAction
                    onPressAction={handleCompostedAction}
                    isActive={true}
                  />
                </TouchableOpacity>
              ) : (
                <PostCompostMessage />
              )}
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
                  {LanguageTranslation("MVP_SOCIAL_PROOF_COUNTER", language)}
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
        userActionWeek={impactList}
        hide={closeCompostImpactModal}
        isVisible={meTabModal}
        onButtonPress={(value: any) => {
          setCompostComplete(value);
          setMeTabModal(false);
          handleItemClick(0);
          scrollRef.current?.scrollTo({
            y: 0,
            animated: true,
          });
        }}
      />
      <LogoutModal
        navigation={navigation}
        hide={closeNotificationModal}
        allow={() => notificationPrompt()}
        isVisible={notificationModal}
        homeScreen={true}
        setNotificationModal={setNotificationModal}
      />
    </SafeAreaView>
  );
};
export default CompostHomeScreen;
