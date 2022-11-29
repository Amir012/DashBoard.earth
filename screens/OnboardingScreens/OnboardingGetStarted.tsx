import React, { useEffect, useState } from "react";
import { Text, View, Image, TouchableOpacity } from "react-native";
import Header from "components/Header";
import HeaderLanguage from "components/HeaderLanguage";
import TitleText from "components/TitleText";
import Button from "components/Button";
import Colors from "constants/Colors";
import SelectLanguageModal from "components/SelectLanguageModal";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue, useSetRecoilState } from "recoil";
import { ActivityIndicator } from "react-native-paper";
import * as Localization from "expo-localization";
import { analytics } from "services/analytics";
import { useSegment } from "hooks/useSegment";
import { styles } from "./styles";
import NetInfo from "@react-native-community/netinfo";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useLazyQuery, useQuery } from "@apollo/client";
import {
  LanguageData,
  TrackTypeData,
  ObjectTypeData,
  LocationTypeData,
  BranchParamsList,
} from "services/state";
import {
  GET_LANGUAGE_VARIABLES,
  GET_TRACK_TYPES,
  GET_OBJECT_TYPES,
  USER_LOCATION_TYPE,
} from "modules/Actions";
import { async } from "@firebase/util";

interface Props {
  navigation: any;
}

const OnboardingWelcome: React.FC<Props> = ({ navigation }) => {
  const [languageSelection, setLanguageSelection] = useState(false);
  const setTrackTypeData = useSetRecoilState(TrackTypeData);
  const setLocationTypeData = useSetRecoilState(LocationTypeData);
  const setObjectTypeData = useSetRecoilState(ObjectTypeData);
  const setLanguageData = useSetRecoilState(LanguageData);
  const language = useRecoilValue(LanguageData);
  const { Segment } = useSegment();
  const [loading, setLoading] = useState(true);
  const ParamsList: any = useRecoilValue(BranchParamsList);

  const [userLanguage, { data, loading: langugaeLoading }] = useLazyQuery(
    GET_LANGUAGE_VARIABLES,
    {
      fetchPolicy: "network-only",
    }
  );

  const { data: trackhTypeData, loading: trackhTypeLoading } = useQuery(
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

  const callLanguageApi = (languageCode: string) => {
    userLanguage({
      variables: { langCode: languageCode },
    });
  };

  useEffect(() => {
    if (locationTypeData && !locationTypeLoading) {
      setLocationTypeData(locationTypeLoading?.userLocationTypes);
    }
  }, [locationTypeData, locationTypeLoading]);

  useEffect(() => {
    if (trackhTypeData && !trackhTypeLoading) {
      setTrackTypeData(trackhTypeData?.trackTypes);
    }
  }, [trackhTypeData, trackhTypeLoading]);

  useEffect(() => {
    if (objectTypeData && !objectTypeLoading) {
      var objectData = objectTypeData?.objectTypes?.nodes;
      setObjectTypeData(objectData);
    }
  }, [objectTypeData, objectTypeLoading]);

  useEffect(() => {
    let isMounted = true;
    AsyncStorage.getItem("Language").then(async(data)=>{
      if (isMounted){
        if (data) {
          if (
            data === "en" ||
            data.toLocaleLowerCase() === "en-us"
          ) {
            await AsyncStorage.setItem("Language", "en-us");
            callLanguageApi("en-us");
          } else {
            await AsyncStorage.setItem("Language", "es-mx");
            callLanguageApi("es-mx");
          }
        }else{
          Localization.getLocalizationAsync()?.then((response)=>{
            const spanish = response?.locale?.substring(0, 2);
            if (spanish === "es") {
              callLanguageApi("es-mx");
            } else {
              callLanguageApi("en-us");
            }
          });
        }
      }
    })
    return () => { isMounted = false }; 
  }, []);

  useEffect(() => {
    if (data && !langugaeLoading) {
      setLanguageData(data);
      setLoading(false);
    }
  }, [data, langugaeLoading]);

  useEffect(() => {
    NetInfo.fetch().then((state) => {
      if (!state.isConnected) {
        navigation.navigate("NetworkErrorScreen");
      }
    });
  }, []);

  const handleLanguage = () => {
    setLanguageSelection(true);
  };

  useEffect(() => {
    analytics.track("Onboarding - Splash Screen");
    Segment?.cio?.trackAnonymous({
      name: "Onboarding - Splash Screen",
    });
  }, []);
  const handlePress = () => {
    analytics.track("Clicked get started");
    Segment?.cio?.trackAnonymous({
      name: "Clicked get started",
    });
    if (ParamsList?.trackId || ParamsList?.actionId) {
      navigation.navigate("SignUp");
    } else {
      navigation.navigate("Onboarding1");
    }
  };

  const handleNonResident = () => {
    analytics.track("onboarding - clicked not an LA resident");
    Segment?.cio?.trackAnonymous({
      name: "onboarding - clicked not an LA resident",
    });
    navigation.navigate("OnboardingCityScreen", { key: "NonLA" });
  };

  return (
    <View style={styles.LaGetStartedMain}>
      {loading ? (
        <ActivityIndicator
          color={Colors.boldGreenGround}
          size="small"
          style={{ flex: 1 }}
        />
      ) : (
        <>
          <View
            style={{
              marginHorizontal: 26,
              marginTop: 52,
            }}
          >
            <HeaderLanguage
              right
              title={"DASHBOARD.EARTH"}
              onPressLangugae={handleLanguage}
              onPressBack={() => {}}
            />
            <SelectLanguageModal
              Visibility={languageSelection}
              Navigation={navigation}
              onPressBack={() => {
                setLanguageSelection(false);
              }}
            />
            <Header
              title="DASHBOARD.EARTH"
              titleStyle={styles.LaGetStartedHeader}
            />
          </View>
          <Image
            style={styles.LaGetStartedImg}
            resizeMode="cover"
            source={require("../../assets/images/OnboardingFirst.png")}
          />
          <TitleText style={styles.LaGetStartedDes}>
            {LanguageTranslation("ONBOARDING_SCREEN_ONE", language)}
          </TitleText>
          <Button
            style={styles.LaGetStartedButton}
            type="primary"
            label={LanguageTranslation(
              "onboarding_screen_one_button",
              language
            )}
            onPress={() => handlePress()}
          />
          <TouchableOpacity
            style={styles.LaGetStartedBtn}
            onPress={handleNonResident}
          >
            <Text style={styles.LaGetStartedSubTitle}>
              {LanguageTranslation("NOT_AN_LA_RESIDENT", language)}
            </Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
};
export default OnboardingWelcome;
