import React, { useEffect, useRef, useState } from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { styles } from "../Action/styles";
import Modal from "react-native-modal";
import BackArrow from "assets/svg/back-dark.svg";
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
  afterAuthDataState,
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
interface Props {
  navigation: any;
  route: any;
}
const ActionFirstScreen: React.FC<Props> = ({ navigation, route }) => {
  const { Segment } = useSegment();
  const language = useRecoilValue(LanguageData);
  const [AfterAuthActionNavigation, setAfterAuthActionNavigation] =
    useState(false);
  const [tracksList, setTracksList] = useState([]);
  const [actionList, setActionList] = useState<any>([]);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const setObjectList = useSetRecoilState(ObjectArrayList);
  const [dataTagsList, setDataTagsList] = useState<any>([]);
  const setMemberShipSource = useSetRecoilState(MemberShipSource);
  const loggedInUserEmail = useRecoilValue(LoggedInUserEmail);
  const authData = useRecoilValue(afterAuthDataState);
  const [afterAuthTrack, setAfterAuthTrack] = useState(false);
  const [trackExist, setTrackExist] = useState(false);
  const [meTabModal, setmeTabModal] = useState(false);
  const [ViewAll,setViewAll]=useState(false);
  const setAuthData = useSetRecoilState(afterAuthDataState);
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
  }, [route]);

  const getAllTracks = () => {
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
  };
  const getTracksAndActions = (datagsIs: any) => {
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
            const currentDate = moment().format("YYYY/MM/DD");
            const endDateEvent = moment(item?.action?.endDate).format(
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
  useFocusEffect(
    React.useCallback(() => {
      if (authData) {
        if (authData?.actionId && actionList?.length > 0) {
          actionList?.map((item: any) => {
            if (item?.action?.id === authData?.actionId) {
              setAfterAuthActionNavigation(true);
            }
          });
        } else if (authData?.trackId && tracksList?.length > 0) {
          tracksList?.map((item: any) => {
            if (item?.id === authData?.trackId) {
              setAfterAuthTrack(true);
            }
          });
        }
        else if(authData?.screenName==="PathDiscoverScreen"){
          setAuthData(null);
        }
      }
    }, [actionList, tracksList])
  );

  return (
    <View style={styles.morePathMain}>
      <View style={{ marginTop: 35 }}>
        <ScrollView
          ref={scrollRef}
          style={{ flexGrow: 1 }}
          showsVerticalScrollIndicator={false}
        >
          <TouchableOpacity
            onPress={() => {
              navigation.navigate("Home");
              global.modal_previous_screen = "home_tab";
            }}
            style={styles.backButton}
          >
            <BackArrow />
          </TouchableOpacity>
          <View>
            <TagsComponent
              onPress={DataTags}
              dataTagsList={dataTagsList}
              navigation={navigation}
            />
          </View>
          <View style={styles.InerContainerActionFirst}>
            <Text style={styles.actions}>
              {LanguageTranslation("ACTIONS_ACTIONS", language)}
            </Text>
            <Text>
              {LanguageTranslation("ACTIONS_ACTIONS_DESCRIPTION", language)}
            </Text>
          </View>
          <TreeListComponent
            home={false}
            allActionLoading={loadingState()}
            tracksList={actionList}
            navigation={navigation}
            screen={"ActionFirstScreen"}
            afterAuthActionNavigation={AfterAuthActionNavigation}
          />
          <View style={styles.Sction}>
            <Text style={styles.actions}>
              {LanguageTranslation("ACTIONS_PATHS", language)}
            </Text>
            <Text
              style={styles.seeall}
              onPress={() => {
<<<<<<< Updated upstream
                if(anonymousUser){
                  setViewAll(true);
                  setmeTabModal(true);
                }
                else{
=======
                if (anonymousUser) {
                  setmeTabModal(true);
                  setViewAll(true);
                } else {
>>>>>>> Stashed changes
                  navigation.navigate("PathDiscoverScreen", {
                    switchTab: true,
                  });
                  global.modal_previous_screen = "PathDiscoverScreen";
                  global.seeAll = true;
                }
              }}
            >
              {LanguageTranslation("HOME_VIEWALL_BUTTON", language)}
            </Text>
          </View>
          <Text style={styles.details}>
            {LanguageTranslation("ACTIONS_PATHS_DESCRIPTION", language)}
          </Text>
          <MorePathdummy
            setTrackExist={setTrackExist}
            allTracksLoading={loadingState()}
            actionList={tracksList}
            navigation={navigation}
            screen={"ActionFirstScreen"}
            afterAuth={afterAuthTrack}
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
