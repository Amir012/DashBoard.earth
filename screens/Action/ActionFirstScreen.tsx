import React, { useEffect, useState } from "react";
import { View, Text, ScrollView, TouchableOpacity,Platform } from "react-native";
import { styles } from "../Action/styles";
import BackArrow from "assets/svg/back-dark.svg";
import { useLazyQuery, useQuery } from "@apollo/client";
import {
  FILTERD_TRACKS_ACTION_LIST,
  GET_All_Track_and_Action,
} from "modules/Program";
import { useRecoilValue, useSetRecoilState } from "recoil";
import {
  LanguageData,
  LoggedInUserId,
  ObjectArrayList,
  UserSavedLocationWithBound,
} from "services/state";
import { LanguageTranslation } from "utils/LanguageData";
import TreeListComponent from "./../HomeScreen/TreeListComponent";
import TagsComponent from "./../HomeScreen/TagsComponent";
import MorePathdummy from "./Morepathdummy";
import { useFocusEffect } from "@react-navigation/native";
import global from "services/global";
interface Props {
  navigation: any;
  route: any;
}
const ActionFirstScreen: React.FC<Props> = ({ navigation, route }) => {
  const language = useRecoilValue(LanguageData);
  const [tracksList, setTracksList] = useState([]);
  const [actionList, setActionList] = useState([]);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const setObjectList = useSetRecoilState(ObjectArrayList);
  const [dataTagsList, setDataTagsList] = useState<any>([]);
  const userSavedLocationWithBound = useRecoilValue<any>(
    UserSavedLocationWithBound
  );
  useFocusEffect(
    React.useCallback(() => {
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
    { data: trackActionByDatatags,error: trackError, loading: trackActionLoading },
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
      variables: {
        datatags: dataagsIs,
        userId: loggedInUserId,
        location: {
          type: "Point",
          coordinates: userSavedLocationWithBound?.userSettings?.nodes[0]
            ?.location?.geojson?.coordinates || [0, 0],
        },
      },
    });
  };
  const { data, loading, error } = useQuery(GET_All_Track_and_Action, {
    variables: {
      userId: loggedInUserId,
      location: {
        type: "Point",
        coordinates: userSavedLocationWithBound?.userSettings?.nodes[0]
          ?.location?.geojson?.coordinates || [0, 0],
      },
    },
    fetchPolicy: "network-only",
  });
  useEffect(() => {
    if (dataTagsList.length == 0 && !loading && data) {
      setTracksList(data?.tracks?.nodes);
      setActionList(data?.trackActions?.nodes);
    } else if (dataTagsList != null) {
      setTracksList(trackActionByDatatags?.tracks?.nodes);
      setActionList(trackActionByDatatags?.trackActions?.nodes);
    }
  }, [data, loading, trackActionByDatatags, trackActionLoading]);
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
       <ScrollView showsVerticalScrollIndicator={false}>
      <View style={{ marginTop: Platform.OS == "ios" && 35 }}>
       
          <TouchableOpacity
            onPress={() => {
              navigation.navigate("Home");
            }}
            style={styles.backButton}
          >
            <BackArrow />
          </TouchableOpacity>
          <View>
            <TagsComponent
              onPress={setDataTags}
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
            allActionLoading={trackActionLoading}
            tracksList={actionList}
            navigation={navigation}
          />
          <View style={styles.Sction}>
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
          <Text>
            {LanguageTranslation("ACTIONS_ACTIONS_DESCRIPTION", language)}
          </Text>
        </View>
        <TreeListComponent
          allActionLoading={trackActionLoading}
          tracksList={actionList}
          navigation={navigation}
          screen={"ActionFirstScreen"}
        />
        <View style={styles.Sction}>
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
      </ScrollView>
    </View>
  );
};
export default ActionFirstScreen;
