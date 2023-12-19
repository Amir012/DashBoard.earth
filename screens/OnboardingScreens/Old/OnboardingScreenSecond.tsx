import {
  FlatList,
  ImageBackground,
  Text,
  TouchableOpacity,
  View,
  Image,
  ScrollView,
} from "react-native";
import React from "react";
import { styles } from "./styles";
import BackBold from "../../../assets/svg/BackBold.svg";
import { LanguageTranslation } from "utils/LanguageData";
import { LanguageData } from "services/state";
import { useRecoilValue } from "recoil";
import ContinueButton from "./components/ContinueButton";
import { analytics } from "services/analytics";
import { useSegment } from "hooks/useSegment";
import Arrow from '../../../assets/svg/Arrow.svg';
interface Props {
  navigation: any;
}
const OnboardingScreenSecond: React.FC<Props> = ({ navigation }) => {
  const language = useRecoilValue(LanguageData);
  const { Segment } = useSegment();
  const data = [
    {
      id: "1",
      name: "TreePeople",
      image: require("../../../assets/images/NatureForAll.png"),
    },
    {
      id: "2",
      name: "Surfrider Foundation",
      image: require("../../../assets/images/Group12.png"),
    },
    {
      id: "3",
      name: "City Plants",
      image: require("../../../assets/images/CityPlantslogo.png"),
    },
    {
      id: "4",
      name: "Los Angeles Waterkeeper",
      image: require("../../../assets/images/WaterKeeper.png"),
    },
  ];

  const handleNonResident = () => {
    analytics.track("onboarding_not_an_LA_resident_clicked");
    Segment?.cio?.trackAnonymous({
      name: "onboarding_not_an_LA_resident_clicked",
    });
    navigation.navigate("OnboardingCityScreen", { key: "NonLA" });
  };

  return (
    <View style={styles.container1}>
      <ScrollView>
        <TouchableOpacity
          style={styles.BackButton}
          onPress={() => navigation.goBack()}
        >
          <BackBold />
        </TouchableOpacity>
        <Text style={styles.headingLabel}>
          {LanguageTranslation("ONBOARDING_SCREEN_CONNECT_WITH", language) ||
            "Connect with what’s happening near you"}
        </Text>
        <ImageBackground
          resizeMode="cover"
          style={styles.BkgImage}
          source={require("../../../assets/images/cleaning.png")}
        >
          <FlatList
            data={data}
            contentContainerStyle={styles.ContantContainerFlat}
            keyExtractor={(item: { id: string }) => item.id}
            renderItem={({ item }: any) => (
              <View style={styles.flatContainer}>
                <Image source={item?.image} style={styles.flatImage} />
                <Text style={styles.flatText }>{item?.name}</Text>
              </View>
            )}
          />
        </ImageBackground>
        <View style={styles.NotLaresidentlink}>     
          {/* <ContinueButton
            lable={
              LanguageTranslation(
                "ONBOARDING_SCREEN_GET_STARTED_BUTTON",
                language
              ) || "Get started!"
            }
            onPress={() => {
              analytics.track("onboarding_partner_page_complete");
              Segment?.cio?.trackAnonymous({
                name: "onboarding_partner_page_complete",
              });
              navigation.navigate("SignUpSocialScreen");
            }}
          /> */}
          <TouchableOpacity style={styles.Continue_Button}
            onPress={() => {
              analytics.track("onboarding_partner_page_complete");
              Segment?.cio?.trackAnonymous({
                name: "onboarding_partner_page_complete",
              });
              navigation.navigate("SignUpSocialScreen");
            }}>
            <Text style={styles.Continuetext1}>{
              LanguageTranslation(
                "ONBOARDING_SCREEN_GET_STARTED_BUTTON",
                language
              ) || "Get started!"
            }</Text>
            <Arrow style={styles.arrowButton1} />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={handleNonResident}
            style={styles.NotLaresidentText}
          >
            <Text style={styles.NotAnLaRas}>
              {LanguageTranslation("NOT_AN_LA_RESIDENT", language) ||
                "Not an LA resident? Bring Dashboard.Earth to your city."}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default OnboardingScreenSecond;
