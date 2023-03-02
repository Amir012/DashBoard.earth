import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity } from "react-native";
import { styles } from "../Action/styles";
import Union from "assets/svg/Union.svg";
import Modal from "react-native-modal";
import Button from "components/Button";
import ImageProgress, {
  default as ProgressImage,
} from "react-native-image-progress";
import AsyncStorage from "@react-native-async-storage/async-storage";
import BackArrow from "assets/svg/back-dark.svg";
import {
  FilterCompare,
  GET_LANGUAGE_VARIABLES,
  GET_OBJECT_TYPES,
  GET_TRACK_TYPES,
  USER_LOCATION_TYPE,
} from "modules/Actions";
import { useLazyQuery, useQuery } from "@apollo/client";
import Swiper from "react-native-swiper";
import {
  FILTERD_TRACKS_ACTION_LIST,
  GET_GROUPS,
  GET_PROGRAM_TRACKS,
  GET_SINGLE_ACTION_NAME,
  GET_SINGLE_TRACK_NAME,
  GET_USER_LOCATION,
  IS_CURRENT_USER_MEMBER_OF_ANY_GROUP,
} from "modules/Program";
import { useRecoilValue, useSetRecoilState } from "recoil";
import {
  BranchParamsList,
  hasBranchDeepLink,
  LanguageData,
  LocaleLedaerData,
  LocationTypeData,
  LoggedInUserId,
  ObjectTypeData,
  TrackTypeData,
  UserSavedBounds,
  UserSavedLocation,
  ProgramJoin,
  MemberShipSource,
} from "services/state";
import { useSegment } from "hooks/useSegment";
import { analytics } from "services/analytics";
import { ActivityIndicator } from "react-native-paper";
import Colors from "constants/Colors";
import { LanguageTranslation } from "utils/LanguageData";
import WhoCompleted from "components/WhoCompleted";
import TrackPatners from "components/TrackPatners";
import Typography from "constants/Typography";
import { background } from "native-base/lib/typescript/theme/styled-system";
import { Image, ScrollView } from "native-base";
import { max } from "moment";
import TreeListComponent from "./../HomeScreen/TreeListComponent";
import TagsComponent from "./../HomeScreen/TagsComponent";
import SocialCard from "screens/ProgramsDetailView/components/SocialCard";
import MorePathTab from "screens/Paths/Tabs/MorePathTab";
import MorePathdummy from "./Morepathdummy";
const topics = [
  { text: "Entertainment" },
  { text: "Cats" },
  { text: "Robots" },
  { text: "Party" },
  { text: "World" },
  { text: "Books" },
  { text: "Fashion" },
  { text: "Applications" },
  { text: "Photography" },
  { text: "Ideas" },
  { text: "War" },
  { text: "Business" },
  { text: "Theater" },
  { text: "Job" },
];
const imageswiper = [
  { source: require("../../assets/images/cleaning.png") },
  { source: require("../../assets/images/Impact&Inspiration.png") },
  { source: require("../../assets/images/Impact&Inspiration.png") },
];
interface Props {
  navigation: any;
  route: any;
}
const ActionFirstScreen: React.FC<Props> = ({ navigation, route }) => {
  const language = useRecoilValue(LanguageData);
  const [tracksList, setTracksList] = useState([]);
  const [actionList, setActionList] = useState([]);
  const [dataTagsList, setDataTagsList] = useState<any>([]);

  useEffect(() => {
    if (route?.params?.idValue) {
      setDataTagsList([route?.params?.idValue]);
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
      getTracksAndActions([]);
    }
  }, [route]);

  const getTracksAndActions = (dataagsIs: any) => {
    getTracksAndActionsByDataTags({
      variables: { datatags: `${dataagsIs}` },
    });
  };

  useEffect(() => {
    if (!trackActionLoading && trackActionByDatatags) {
      setTracksList(trackActionByDatatags?.tracks?.nodes);
      setActionList(trackActionByDatatags?.trackActions?.nodes);
    }
  }, [trackActionByDatatags, trackActionLoading]);

  const setDataTags = (dataTag: any) => {
    let list = dataTagsList;
    const exist = dataTagsList?.find((item: any) => item === dataTag);
    if (exist) {
      const index = dataTagsList?.findIndex((item: any) => item === dataTag);
      list.splice(index, 1);
    } else {
      list.push(dataTag);
    }
    getTracksAndActions(dataTagsList);
    setDataTagsList([...list]);
  };

  return (
    <View style={styles.morePathMain}>
      <ScrollView>
        <TouchableOpacity
          onPress={() => {
            navigation.navigate("Home");
          }}
          style={styles.backButton}
        >
          <BackArrow color={"green"} />
        </TouchableOpacity>
        <View>
          <TagsComponent
            onPress={setDataTags}
            dataTagsList={dataTagsList}
            navigation={navigation}
          />
        </View>
        <View
          style={{
            display: "flex",
            flexDirection: "column",
            paddingTop: 15,
            paddingLeft: 24,
          }}
        >
          <Text style={styles.actions}>
            {LanguageTranslation("ACTIONS_ACTIONS", language)}
          </Text>
          <Text>
            {LanguageTranslation("ACTIONS_ACTIONS_DESCRIPTION", language)}
          </Text>
        </View>
        <TreeListComponent
          allActionLoading={trackActionLoading}
          tracksList={tracksList}
          navigation={navigation}
        />
        <View
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            marginTop: 32,
            paddingLeft: 24,
          }}
        >
          <Text style={styles.actions}>
            {LanguageTranslation("ACTIONS_PATHS", language)}
          </Text>
          <Text
            style={styles.seeall}
            onPress={() => {
              navigation.navigate("PathDiscoverScreen");
            }}
          >
            {LanguageTranslation("HOME_VIEWALL_BUTTON", language)}
          </Text>
        </View>
        <Text style={styles.details}>
          {LanguageTranslation("ACTIONS_PATHS_DESCRIPTION", language)}
        </Text>
        <MorePathdummy
          allTracksLoading={trackActionLoading}
          actionList={tracksList}
          navigation={navigation}
        />
        <View></View>
      </ScrollView>
    </View>
  );
};
export default ActionFirstScreen;
