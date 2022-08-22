import React, { useEffect, useState } from "react";
import { ScrollView, View, ImageBackground, Image, Text } from "react-native";
import Header from "../../components/Header";
import HeaderLanguage from "../../components/HeaderLanguage";
import TitleText from "../../components/TitleText";
import Button from "../../components/Button";
import Colors from "../../constants/Colors";
import { sharedStyles } from "./shared";
import SelectLanguageModal from "../../components/SelectLanguageModal";
import Typography from "../../constants/Typography";
import { LanguageTranslation } from "../../utils/LanguageData";
import { useRecoilValue, useSetRecoilState } from "recoil";
import {
  LanguageData,
  TrackTypeData,
  ObjectTypeData,
  LocationTypeData,
} from "../../services/state";
import NetInfo from "@react-native-community/netinfo";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useLazyQuery, useQuery } from "@apollo/client";
import {
  GET_LANGUAGE_VARIABLES,
  GET_TRACK_TYPES,
  GET_OBJECT_TYPES,
  USER_LOCATION_TYPE,
} from "../../modules/Actions";
import { ActivityIndicator } from "react-native-paper";
import * as Localization from "expo-localization";
// import Localization from 'expo';
import { analytics } from "../../services/analytics";
import { useSegment } from "../../hooks/useSegment";

interface Props {}

const OnboardingWelcome: React.FC<Props> = ({ navigation }) => {
  const [languageSelection, setLanguageSelection] = useState(false);
  const setTrackTypeData = useSetRecoilState(TrackTypeData);
  const setLocationTypeData = useSetRecoilState(LocationTypeData);
  const setObjectTypeData = useSetRecoilState(ObjectTypeData);
  const setLanguageData = useSetRecoilState(LanguageData);
  const language = useRecoilValue(LanguageData);
  const { Segment } = useSegment();
  const [loading, setLoading] = useState(true);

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
    (async () => {
      let selectedLanguage = await AsyncStorage.getItem("Language");
      const { locale } = await Localization.getLocalizationAsync();
      const spanish = locale.substring(0, 2);
      if (selectedLanguage) {
        if (
          selectedLanguage === "en" ||
          selectedLanguage.toLocaleLowerCase() === "en-us"
        ) {
          await AsyncStorage.setItem("Language", "en-us");
          callLanguageApi("en-us");
        } else {
          await AsyncStorage.setItem("Language", "es-mx");
          callLanguageApi("es-mx");
        }
      } else {
        if (spanish === "es") {
          callLanguageApi("es-mx");
        } else {
          callLanguageApi("en-us");
        }
      }
    })();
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

  const handlePressBack = () => {
    //Doing nothing for the time being
  };
  const handleLanguage = () => {
    setLanguageSelection(true);
  };

  const handlePress = () => {
    analytics.track("onboarding - start");
    Segment.track("onboarding - start");
    navigation.navigate("Onboarding1");
  };

  return (
    <View style={sharedStyles.getStartedContainer}>
      {loading ? (
        <ActivityIndicator
          color={Colors.boldGreenGround}
          size="small"
          style={{ flex: 1 }}
        />
      ) : (
        <>
          <View style={{ marginHorizontal: 26, marginTop: 86 }}>
            <HeaderLanguage
              right
              title={"DASHBOARD.EARTH"}
              onPressBack={handlePressBack}
              onPressLangugae={handleLanguage}
            />
            <SelectLanguageModal
              Visibility={languageSelection}
              Navigation={navigation}
              onSubmit={() => {}}
              onPressBack={() => {
                setLanguageSelection(false);
              }}
            />
            <Header
              title="DASHBOARD.EARTH"
              titleStyle={[
                sharedStyles.onboardingHeaderTitle,
                Typography.HeadingSmall,
              ]}
            />
          </View>
          <Image
            style={sharedStyles.getStartedBackImg}
            resizeMode="cover"
            source={require("../../assets/images/OnboardingFirst.png")}
          />
          <TitleText
            style={[
              sharedStyles.getStartedOnboardingText,
              sharedStyles.textMargin,
              Typography.OnboardingType,
              { marginHorizontal: 26, textAlign: "left" },
            ]}
          >
            {LanguageTranslation("ONBOARDING_SCREEN_ONE", language)}
          </TitleText>
          <Button
            style={sharedStyles.getStartedButton}
            type="primary"
            label={LanguageTranslation("GET_STARTED", language)}
            onPress={() => handlePress()}
          />
        </>
      )}
    </View>
  );
};
export default OnboardingWelcome;
