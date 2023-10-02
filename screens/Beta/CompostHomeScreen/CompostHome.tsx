import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  Animated,
} from "react-native";
import { styles } from "./styles";
import { useRecoilValue } from "recoil";
import { LanguageTranslation } from "utils/LanguageData";
import { LanguageData, LoggedInUserId } from "services/state";
import CompostHeader from "components/CompostHeader";
import Colors from "constants/Colors";
import { LinearGradient } from "expo-linear-gradient";
import CompostWhoComplete from "components/CompostWhoComplete";
import Typography from "constants/Typography";
import ImpactCard from "./Component/ImpactCard";
import CompostImpactModal from "components/CompostImpactModal";
import NeighborhoodCard from "./Component/Neighborhood";
import { analyticsService } from "services/analytics";
import global from "../../../services/global";
import SproutsCounterHeader from "components/SproutsCounterHeader";
import AvatarHeader from "components/AvatarHeader";

interface Props {
  navigation: any;
  route: any;
}

const CompostHomeScreen: React.FC<Props> = ({ navigation, route }) => {
  const language = useRecoilValue(LanguageData);
  const [selectedItem, setSelectedItem] = useState<number>(0);
  const [meTabModal, setMeTabModal] = useState(false);
  const [ViewAll, setViewAll] = useState(false);
  const [compostComplete, setCompostComplete] = useState(false);
  const loggedInUserId = useRecoilValue(LoggedInUserId);

  const items = [
    { id: 0, text: "HOME_INDIVIDUAL_IMPACT" },
    { id: 1, text: "HOME_NEIGHBORHOOD_IMPACT" },
    { id: 2, text: "HOME_LA_IMPACT" },
  ];

  const [actionHeight] = useState(new Animated.Value(233));
  const [actionWidth] = useState(new Animated.Value(233));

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

  const value = [
    {
      __typename: "User",
      displayName: "Roxanne C",
      profilePicture: {
        url: "https://dbe-launchql.s3.us-west-2.amazonaws.com/m5i1t2hnip-picture-1689820854759",
        mime: "image/jpeg",
        filename: "picture-1689820854759",
      },
      id: "dc4aceb1-1144-4e63-7252-c5d1ec272090",
    },
    {
      __typename: "User",
      displayName: "Joris G",
      profilePicture: {
        url: "https://dbe-launchql.s3.us-west-2.amazonaws.com/aqe1xsio5i-screenshot-2023-06-26-at-13.43.01.png",
        mime: "image/png",
        filename: "Screenshot 2023-06-26 at 13.43.01.png",
      },
      id: "dc878de7-281a-4df1-e682-f30fb90baa9f",
    },
  ];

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
  };

  const Close = () => {
    setViewAll(false);
    setMeTabModal(false);
  };

  const handleCompostedAction = () => {
    analyticsService.track({
      event: "MVP_homescreen_log_action_clicked",
      userId: loggedInUserId,
    });
    setMeTabModal(true);
  };

  const renderSelectedTab = (
    compostComplete: boolean,
    selectedIndex?: number
  ) => {
    switch (selectedIndex) {
      case 0:
        if (compostComplete) {
          return (
            <ImpactCard
              title={
                "You’re on track to divert 6lbs of waste from the LA landfill this week."
              }
              text={"That’s the size of a Sri Lankan parakeet!"}
              image={require("../../../assets/images/Parrot.png")}
              ImageStyle={styles.main_image}
              selectedItem={selectedItem}
            />
          );
        } else {
          return (
            <View>
              <ImpactCard
                title={
                  "You’re on track to divert 6lbs of waste from the LA landfill this week."
                }
                text={"That’s the size of a Sri Lankan parakeet!"}
                image={require("../../../assets/images/Parrot.png")}
                ImageStyle={styles.main_image}
                selectedItem={selectedItem}
              />
              <ImpactCard
                title={
                  "You’re on track to preventing 3.5 lbs of C02e emissions from entering the "
                }
                text={
                  "That’s like keeping a gas car off the road for 4.1 miles."
                }
                image={require("../../../assets/images/CarIcon.png")}
                selectedItem={selectedItem}
                ImageStyle={styles.main_image_2}
              />
            </View>
          );
        }
      case 1:
        return <NeighborhoodCard />;
      case 2:
        return (
          <View>
            <View style={{paddingHorizontal: 16}}>
              <Image
                style={{ width: "100%", aspectRatio: 361 / 460, height: undefined }}
                source={require("../../../assets/images/LosAngelesGraph.png")}
              />
            </View>
          </View>
        );
      default:
        return null;
    }
  };

  return (
    <View style={styles.main_container_fork3}>
      <ScrollView
        style={styles.mainScrollView}
        showsVerticalScrollIndicator={false}
      >
        <CompostHeader
          leftAction={
            <AvatarHeader
              image={require("../../../assets/images/Profile.png")}
            />
          }
          rightAction={<SproutsCounterHeader />}
        />
        {compostComplete === false ? (
          <View style={styles.HomeContainer}>
            <Text style={styles.featured}>
              {LanguageTranslation("HOME_HEADER", language) ||
                "Action for you in"}
            </Text>
          </View>
        ) : null}

        {compostComplete === false ? (
          <TouchableOpacity
            style={styles.actionView}
            onPress={() => {
              setmeTabModal(true);
            }}
          >
            <Animated.View
              style={[
                styles.animatedView,
                {
                  width: actionWidth,
                  height: actionHeight,
                },
              ]}
            >
              <LinearGradient
                style={styles.gradient}
                locations={[0, 0.7]}
                colors={[Colors.login_gradient, Colors.gradeintColor]}
                start={{ x: 0.5, y: 0.9 }}
                end={{ x: 0.5, y: 0.1 }}
              ></LinearGradient>
            </Animated.View>
            <TouchableOpacity
              style={styles.IconPress}
              onPress={handleCompostedAction}
            >
              <View style={styles.IconView}>
                <Image
                  style={styles.addIcon}
                  source={require("../../../assets/images/PlusCircle.png")}
                />
                <Text style={styles.graident_text}>
                  {LanguageTranslation("HOME_BUTTON", language)}
                </Text>
              </View>
            </TouchableOpacity>
          </TouchableOpacity>
        ) : null}
        {compostComplete === false ? (
          <View style={styles.weeklyLoggedText}>
            <CompostWhoComplete
              completors={value}
              imageStyle={{ width: 24, height: 24 }}
              totalCount={"28"}
              labelStyle={[
                {
                  color: Colors.primaryGround900,
                  opacity: 0.6,
                },
                Typography.memberText,
              ]}
            />
            <Text style={styles.component_text}>
              {LanguageTranslation("HOME_SOCIAL_COUNTER", language)}
            </Text>
          </View>
        ) : null}
        <View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={[styles.scrollView]}
          >
            <View
              style={{ paddingEnd: 22, paddingStart: 10, flexDirection: "row" }}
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
                    style={[
                      styles.itemText,
                      { opacity: selectedItem === item?.id ? 1 : 0.5 },
                    ]}
                  >
                    {LanguageTranslation(item.text, language)}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
          <View style={styles.underline}></View>
        </View>
        <View style={{ marginVertical: 10 }}>
          {renderSelectedTab(compostComplete, selectedItem)}
        </View>
      </ScrollView>
      <CompostImpactModal
        navigation={navigation}
        hide={() => Close()}
        isVisible={meTabModal}
        viewall={ViewAll}
        onButtonPress={(value) => {
          setCompostComplete(value);
          setMeTabModal(false);
        }}
      />
    </View>
  );
};
export default CompostHomeScreen;
