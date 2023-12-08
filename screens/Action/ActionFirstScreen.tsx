import React, { useEffect, useRef, useState } from "react";
import { View, Text, ScrollView, ImageBackground, BackHandler } from "react-native";
import { TouchableOpacity } from "react-native-gesture-handler";
import { styles } from "../Action/styles";
import Modal from "react-native-modal";
import { useLazyQuery } from "@apollo/client";
import {
  FILTERD_TRACKS_ACTION_LIST,
  GET_All_Track_and_Action,
} from "modules/Program";
import { useRecoilValue, useSetRecoilState } from "recoil";
import {
  LanguageData,
  LoggedInUserEmail,
  LoggedInUserId,
  MemberShipSource,
  ObjectArrayList,
  UserSavedLocationWithBound,
} from "services/state";
import { LanguageTranslation } from "utils/LanguageData";
import TreeListComponent from "./../HomeScreen/TreeListComponent";
import TagsComponent from "./../HomeScreen/TagsComponent";
import MorePathdummy from "./Morepathdummy";
import { useFocusEffect, useScrollToTop } from "@react-navigation/native";
import { useSegment } from "hooks/useSegment";
import { analytics } from "services/analytics";
import moment from "moment";
import global from "../../services/global";
import Button from "components/Button";
import DefaultUserModal from "components/DefaultUserModal";
import AsyncStorage from "@react-native-async-storage/async-storage";
import ProgramDetailActionCard from "screens/ProgramsDetailView/components/ProgramDetailActionCard";
import { LinearGradient } from "expo-linear-gradient";
import Colors from "constants/Colors";
import { analyticsService } from "services/analytics";

interface Props {
  navigation: any;
  route: any;
}
const ActionFirstScreen: React.FC<Props> = ({ navigation, route }) => {
  const { Segment } = useSegment();
  const language = useRecoilValue(LanguageData);
  const [tracksList, setTracksList] = useState([]);
  const [actionList, setActionList] = useState<any>([]);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const setObjectList = useSetRecoilState(ObjectArrayList);
  const [dataTagsList, setDataTagsList] = useState<any>([]);
  const setMemberShipSource = useSetRecoilState(MemberShipSource);
  const loggedInUserEmail = useRecoilValue(LoggedInUserEmail);

  const [trackExist, setTrackExist] = useState(false);
  const [meTabModal, setmeTabModal] = useState(false);
  const [ViewAll, setViewAll] = useState(false);

  const userSavedLocationWithBound = useRecoilValue<any>(
    UserSavedLocationWithBound
  );

  const [anonymousUser, setanonymousUser] = useState<any>();
  useEffect(() => {
    (async () => {
      const userInfo = await AsyncStorage.getItem("USER_INFO");
      setanonymousUser(userInfo);
    })();
  }, [anonymousUser]);

  const scrollRef = useRef();
  useScrollToTop(scrollRef);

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

  useFocusEffect(
    React.useCallback(() => {
      scrollRef.current?.scrollTo({
        y: 0,
        animated: true,
      });
      setMemberShipSource("action_tab");
      setObjectList(null);
    }, [])
  );

  useEffect(() => {
    if (route?.params?.idValue) {
      setDataTagsList([route?.params?.idValue]);
    } else {
      setDataTagsList([]);
    }
  }, [route]);

  const [
    getTracksAndActionsByDataTags,
    { data: trackActionByDatatags, loading: trackActionLoading },
  ] = useLazyQuery(FILTERD_TRACKS_ACTION_LIST, {
    fetchPolicy: "network-only",
  });

  useEffect(() => {
    if (route?.params?.idValue) {
      getTracksAndActions([`${route?.params?.idValue}`]);
    } else {
      getAllTracks();
    }
  }, [route?.params?.idValue]);

  const getAllTracks = () => {
    if (!loading) {
      getTracksAndActionsWithoutDataTags({
        variables: {
          userId: loggedInUserId,
          location: {
            type: "Point",
            coordinates: userSavedLocationWithBound?.userSettings?.nodes[0]
              ?.location?.geojson?.coordinates || [0, 0],
          },
        },
      });
    }
  };
  const getTracksAndActions = (datagsIs: any) => {
    if (!trackActionLoading) {
      getTracksAndActionsByDataTags({
        variables: {
          datatags: datagsIs,
          userId: loggedInUserId,
          location: {
            type: "Point",
            coordinates: userSavedLocationWithBound?.userSettings?.nodes[0]
              ?.location?.geojson?.coordinates || [0, 0],
          },
        },
      });
    }
  };

  const [getTracksAndActionsWithoutDataTags, { data, loading }] = useLazyQuery(
    GET_All_Track_and_Action,
    {
      fetchPolicy: "network-only",
    }
  );

  const getEventResult = (trackActions: any) => {
    let eventArray: any = [];
    let actionsArray: any = [];
    if (trackActions?.length > 0) {
      trackActions.map((item: any) => {
        if (item?.action?.dataTags?.length > 0) {
          const itemValue = item?.action?.dataTags?.find(
            (dataTag: any) => dataTag === "event-action"
          );
          if (itemValue) {
            const currentDate = moment(new Date()).format("YYYY/MM/DD");
            const endDateEvent = moment(item?.action?.endDate, "YYYY/MM/DD").format(
              "YYYY/MM/DD"
            );
            if (currentDate <= endDateEvent) {
              eventArray.push({ ...item, tag: "event" });
            } else {
              actionsArray.push({ ...item, tag: "action" });
            }
          } else {
            actionsArray.push({ ...item });
          }
        } else {
          actionsArray.push({ ...item });
        }
      });
      setActionList([...eventArray, ...actionsArray]);
    } else {
      setActionList(trackActions);
    }
  };

  useEffect(() => {
    if (dataTagsList?.length === 0 && !loading && data) {
      setTracksList(data?.tracks?.nodes);
      getEventResult(data?.trackActions?.nodes);
    } else if (
      dataTagsList != null &&
      trackActionByDatatags?.trackActions?.nodes
    ) {
      getEventResult(trackActionByDatatags?.trackActions?.nodes);
      setTracksList(trackActionByDatatags?.tracks?.nodes);
    }
  }, [data, loading, trackActionByDatatags, trackActionLoading]);

  const DataTags = (dataTag: any) => {
    global.navigation_tap = "ActionFirstScreen";
    let list: any = [];
    const exist = dataTagsList?.find((item: any) => item === dataTag);
    if (exist) {
      const index = dataTagsList?.findIndex((item: any) => item === dataTag);
      list.splice(index, 1);
    } else {
      list.push(dataTag);
      analytics.track("filter_pressed_home_screen", {
        filter_name: dataTag,
        filter_screen: "action_tab",
      });
      analytics?.getPeople()?.set({
        filter_name: dataTag,
        filter_screen: "action_tab",
      });
      Segment?.cio?.track(loggedInUserId, {
        name: "filter_pressed_home_screen",
        data: {
          filter_name: dataTag,
          filter_screen: "action_tab",
        },
      });
      Segment?.cio?.identify(loggedInUserId, {
        filter_name: dataTag,
        filter_screen: "action_tab",
        email: loggedInUserEmail,
      });
    }
    if (list?.length === 0) {
      getAllTracks();
    } else {
      getTracksAndActions(list);
    }
    setDataTagsList([...list]);
  };

  const loadingState = () => {
    if (dataTagsList?.length > 0) {
      return trackActionLoading;
    } else {
      return loading;
    }
  };
  const Close = () => {
    setViewAll(false);
    setmeTabModal(false);
  };

  const isempty = () => {
    return (
      <View style={styles.emptyListView}>
        <Text style={styles.emptylisttext}>
          It looks like we don’t have any paths that fit your search! Change
          your filters to explore other options.
        </Text>
      </View>
    );
  };
  return (
    <View style={styles.morePathMain}>
      <View>
        <ScrollView
          ref={scrollRef}
          style={{ flexGrow: 1 }}
          showsVerticalScrollIndicator={false}
        >
          <View style={{ paddingTop: 18 }}>
            <Text style={styles.heading_text}>
              {LanguageTranslation("ACTIONS_INTREST_HEADER", language)}
            </Text>
            <TagsComponent
              onPress={DataTags}
              dataTagsList={dataTagsList}
              navigation={navigation}
            />
          </View>

          <TouchableOpacity
            style={{ marginHorizontal: 16 }}
            onPress={() => {
              analyticsService.track({
                event: "learn_more_compost",
                userId: loggedInUserId,
              });
              navigation.navigate("Learn");
            }}
          >
            <ImageBackground
              source={require("../../assets/images/Explore_learn_more.png")}
              style={styles.explore_image}
              style={{ height: 205 }}
              resizeMode="cover"
              borderRadius={10}
            >
              <LinearGradient
                style={styles.gradient}
                locations={[0, 0.7]}
                colors={[
                  Colors.explore_tab_linear_action_color2,
                  Colors.explore_tab_linear_action_color,
                ]}
                start={{ x: 0, y: 1 }}
                end={{ x: 1, y: 0.5 }}
              >
                <Text style={styles.explore_image_text} numberOfLines={1}>
                  {LanguageTranslation("LEARN_ABOUT_COMPOSTING", language)}
                </Text>
              </LinearGradient>
            </ImageBackground>
          </TouchableOpacity>
          <View style={styles.InerContainerActionFirst}>
            <Text style={styles.actions_title}>
              {LanguageTranslation("ACTIONS_ACTIONS", language)}
            </Text>
            <Text style={styles.action_description}>
              {LanguageTranslation("ACTIONS_ACTIONS_DESCRIPTION", language)}
            </Text>
          </View>
          <TreeListComponent
            home={false}
            allActionLoading={loadingState()}
            tracksList={actionList}
            navigation={navigation}
            screen={"ActionFirstScreen"}
          />
          <ProgramDetailActionCard
            navigation={navigation}
            data={actionList}
            TreesData={actionList}
          />
          <View style={styles.Sction}>
            <Text style={styles.actions_title}>
              {LanguageTranslation("ACTIONS_PATHS", language)}
            </Text>
            <Text style={styles.action_description}>
              {LanguageTranslation("ACTIONS_PATHS_DESCRIPTION", language)}
            </Text>
          </View>
          <MorePathdummy
            setTrackExist={setTrackExist}
            allTracksLoading={loadingState()}
            actionList={tracksList}
            navigation={navigation}
            screen={"ActionFirstScreen"}
            empty={isempty}
          />
        </ScrollView>
      </View>
      <DefaultUserModal
        navigation={navigation}
        hide={() => Close()}
        isVisible={meTabModal}
        viewall={ViewAll}
      />
      <Modal isVisible={trackExist}>
        <View style={styles.modalContainer}>
          <Text style={styles.modalTitle}>
            {LanguageTranslation(
              "HOME_ACTION_NOT_AVAILABLE_LOCATION",
              language
            )}
          </Text>
          <Button
            label={LanguageTranslation(
              "HOME_ACTION_NOT_AVAILABLE_LOCATION_BUTTON",
              language
            )}
            style={styles.modalBtn}
            onPress={() => setTrackExist(false)}
          />
        </View>
      </Modal>
    </View>
  );
};
export default ActionFirstScreen;
