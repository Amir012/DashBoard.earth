import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity } from "react-native";
import { styles } from "./styles";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  GET_LANGUAGE_VARIABLES,
  GET_OBJECT_TYPES,
  GET_TRACK_TYPES,
  USER_LOCATION_TYPE,
} from "modules/Actions";
import { useLazyQuery, useQuery } from "@apollo/client";
import Swiper from "react-native-swiper";
import {
  GET_ALL_ACTIONS,
  GET_GROUPS,
  GET_Impact_Images,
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
import { LanguageTranslation } from "utils/LanguageData";
import { Image, ScrollView } from "native-base";
import TreeListComponent from "./TreeListComponent";
import TagsComponent from "./TagsComponent";
import Colors from "constants/Colors";
import { Circle } from "react-native-svg";
// import IndividualPartner from '../Partners/IndividualPartner'
const imageswiper = [
  { source: require("../../assets/images/Impact&Inspiration.png") },
  { source: require("../../assets/images/Impact&Inspiration.png") },
  { source: require("../../assets/images/Impact&Inspiration.png") },
  { source: require("../../assets/images/Impact&Inspiration.png") },
];
interface Props {
  navigation: any;
  route: any;
}
const HomeScreen: React.FC<Props> = ({ navigation, route }) => {
  const language = useRecoilValue(LanguageData);
  const setLanguageData = useSetRecoilState(LanguageData);
  const setTrackTypeData = useSetRecoilState(TrackTypeData);
  const setLocationTypeData = useSetRecoilState(LocationTypeData);
  const setObjectTypeData = useSetRecoilState(ObjectTypeData);
  const setLocation = useSetRecoilState(UserSavedLocation);
  const setLocationForBounds = useSetRecoilState(UserSavedBounds);
  const setUserID = useSetRecoilState(LoggedInUserId);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const setMemberShipSource = useSetRecoilState(MemberShipSource);
  const [impactImageData,setImpactImageData]=useState([]);
  const { data: allActionList, loading: allActionLoading } = useQuery(
    GET_ALL_ACTIONS,
    {
      fetchPolicy: "no-cache",
    }
  );
  
  const { data: InsprationImageData, loading: InsperationImageLoading } = useQuery(
    GET_Impact_Images,
    {
      variables: { dataTags: "homepage-impact" },
      fetchPolicy: "no-cache",
    }
  );

  const { data: locationData, loading: locationLoading } = useQuery(
    GET_USER_LOCATION,
    {
      variables: { userId: loggedInUserId },
      fetchPolicy: "no-cache",
    }
  );

  const [userLanguage, { data: languageData, loading: languageLoading }] =
    useLazyQuery(GET_LANGUAGE_VARIABLES, {
      fetchPolicy: "network-only",
    });

  const { data: trackTypeData, loading: trackTypeLoading } = useQuery(
    GET_TRACK_TYPES,
    {
      fetchPolicy: "network-only",
    }
  );
  const { data: objectTypeData, loading: objectTypeLoading } = useQuery(
    GET_OBJECT_TYPES,
    {
      fetchPolicy: "network-only",
    }
  );

  const { data: locationTypeData, loading: locationTypeLoading } = useQuery(
    USER_LOCATION_TYPE,
    {
      fetchPolicy: "network-only",
    }
  );
  useEffect(()=>{
    if(!InsperationImageLoading && InsprationImageData){
      setImpactImageData(InsprationImageData?.impacts?.nodes)
    }
  },[InsprationImageData,InsperationImageLoading])

  useEffect(() => {
    setUserID(loggedInUserId);
    (async () => {
      const selectedLanguage = await AsyncStorage.getItem("Language");
      if (selectedLanguage) {
        userLanguage({
          variables: { langCode: selectedLanguage },
        });
      }
    })();
  }, []);

  useEffect(() => {
    if (languageData && !languageLoading) {
      setMemberShipSource("all paths");
      setLanguageData(languageData);
    }
  }, [languageData, languageLoading]);

  useEffect(() => {
    if (trackTypeData && !trackTypeLoading) {
      var careData = trackTypeData?.trackTypes?.nodes?.find(
        (item: any) => item?.ref === "CARE"
      );
      setTrackTypeData(careData);
    }
  }, [trackTypeData, trackTypeLoading]);

  useEffect(() => {
    if (objectTypeData && !objectTypeLoading) {
      var objectData = objectTypeData?.objectTypes?.nodes;
      setObjectTypeData(objectData);
      
    }
  }, [objectTypeData, objectTypeLoading]);

  React.useEffect(() => {
    if (locationTypeData && !locationTypeLoading) {
      setLocationTypeData(locationTypeData?.userLocationTypes?.nodes);
    }
  }, [locationTypeData, locationTypeLoading]);

  useEffect(() => {
    if (!locationLoading && locationData) {
      const location = {
        type: "Point",
        coordinates: [
          locationData?.userSettings?.nodes[0]?.location?.geojson
            ?.coordinates[0],
          locationData?.userSettings?.nodes[0]?.location?.geojson
            ?.coordinates[1],
        ],
      };
      setLocation(location);
      if (locationData?.userSettings?.nodes[0]?.bounds) {
        setLocationForBounds(locationData?.userSettings?.nodes[0]?.bounds);
      }
    }
  }, [locationData, locationLoading]);

  const handleNavigationSeeALl = () => {
    navigation.navigate("ActionFirstScreen");
  };

  const onPress = (item: any) => {
    navigation.navigate("ActionFirstScreen", { idValue: item });
  };

  return (
    <View style={styles.morePathMain}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.HomeContainer}>
          <Text style={styles.featured}>
            {LanguageTranslation("HOME_FEATURED", language)}
          </Text>
          <Text style={styles.seeall} onPress={() => handleNavigationSeeALl()}>
            {LanguageTranslation("HOME_VIEWALL_BUTTON", language)}
          </Text>
        </View>
        <TreeListComponent
          allActionLoading={allActionLoading}
          tracksList={allActionList?.trackActions?.nodes}
          navigation={navigation}
        />

        <Text style={styles.Impact}>
          {LanguageTranslation("HOME_IMPACT", language)}
        </Text>
        <Swiper
          paginationStyle={{ marginTop: 50 }}
          activeDotColor={Colors.accentCoral}
          dotColor={"#999999"}
          activeDotStyle={{backgroundColor:Colors.accentCoral,height:11,width:11,borderRadius:20}}
          height={245}
          autoplay={false}
        >
          {impactImageData.map((item) => {
            return (
            <Image
                style={styles.socialImg}
                alt="data"
                height={180}
                width={180}
                source={{uri:item?.image?.url}}
              />        
            );
          })}
        </Swiper>

        <View>
          <Text style={styles.explore}>
            {LanguageTranslation("HOME_EXPLORE", language)}
          </Text>
          <View>
            <TagsComponent
              onPress={onPress}
              dataTagsList={[]}
              navigation={navigation}
            />
          </View>
        </View>
      </ScrollView>
    </View>
  );
};
export default HomeScreen;
