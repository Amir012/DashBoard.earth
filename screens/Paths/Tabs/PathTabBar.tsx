import React, { useState, useEffect } from "react";
import { View, TouchableOpacity, Text } from "react-native";
import { useRecoilValue, useSetRecoilState } from "recoil";
import {
  deepLinkModal,
  LanguageData,
  LoggedInUserId,
  MemberShipSource,
} from "../../../services/state";
import { styles } from "./styles";
import { TABS } from "../PathConstants";
import Colors from "constants/Colors";
import { analytics } from "services/analytics";
import { useSegment } from "hooks/useSegment";
import { LanguageTranslation } from "utils/LanguageData";
import { useFocusEffect } from "@react-navigation/native";

interface TabItemProps {
  title: string;
  isActive: boolean;
  onPress: () => void;
  left: boolean;
}

const TabItem: React.FC<TabItemProps> = ({
  title,
  left,
  isActive,
  onPress,
}) => {
  return (
    <>
      {left ? (
        <TouchableOpacity
          onPress={onPress}
          style={[
            styles.tabView,
            {
              backgroundColor: isActive
                ? Colors.warmNeutralGround
                : Colors.newGroundGreen,
              borderTopRightRadius: isActive ? 10 : 0,
            },
          ]}
        >
          <Text style={isActive ? styles.tabText : styles.tabTextSimple}>
            {title ?? "undefined"}
          </Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          onPress={onPress}
          style={[
            styles.tabView,
            {
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              backgroundColor: isActive
                ? Colors.warmNeutralGround
                : Colors.newGroundGreen,
              borderTopLeftRadius: isActive ? 10 : 0,
            },
          ]}
        >
          <Text style={isActive ? styles.tabText : styles.tabTextSimple}>
            {title ?? "undefined"}
          </Text>
        </TouchableOpacity>
      )}
    </>
  );
};

interface TabProps {
  userData?: any;
  initialPath: any;
  children: (selectedTab: string) => React.ReactNode;
  navigation: any;
  route: any;
}

const PathTabBar: React.FC<TabProps> = ({
  navigation,
  children,
  initialPath,
  route,
}) => {
  const [selectedTab, setSelectedTab] = useState(TABS.MYPATHS);
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const deeplinkModalValue = useRecoilValue(deepLinkModal);
  const [loadingNextScreen, isDataFromPreviousScreen] = useState(true);
  const { Segment } = useSegment();
  const morePathTitle = LanguageTranslation(
    "PATHS_NAVIGATION_MORE_PATHS",
    language
  );
  const setMemberShipSource = useSetRecoilState(MemberShipSource);

  const myPathTitle = LanguageTranslation(
    "PATHS_NAVIGATION_ALL_PATHS",
    language
  );
  useFocusEffect(
    React.useCallback(() => {
      if(route?.params?.switchTab){
        setMemberShipSource("more_paths");
        setSelectedTab(TABS.MOREPATHS);
      }else{
        setMemberShipSource("my_paths");
      }
    }, [route])
  );
  
  useEffect(() => {
    if (initialPath === true) {
      handleMemberPress();
    }
  }, [initialPath]);

  useEffect(() => {
    if (route?.params?.child?.trackId && deeplinkModalValue === false) {
      analytics.identify(loggedInUserId);
      navigation.navigate("ProgramsDetail", {
        ownerId: route?.params?.child?.ownerId,
        trackId: route?.params?.child?.trackId,
        trackItem: route?.params?.child?.trackItem,
        previousScreen: "ProgramCongrats",
      });
    }
    isDataFromPreviousScreen(false);
  }, []);

  const handleMorePathPress = () => {
    setMemberShipSource("more_paths");
    setSelectedTab(TABS.MOREPATHS);
  };
  const handleMemberPress = () => {
      setMemberShipSource("my_paths");
      setSelectedTab(TABS.MYPATHS);
  };

  return (
    <>
      <View style={styles.container}>
        <TabItem 
          isActive={selectedTab === TABS.MYPATHS}
          title={LanguageTranslation("MY_PROGRAMS", language)}
          onPress={handleMemberPress}
          left={true}
        />
        <TabItem
          isActive={selectedTab === TABS.MOREPATHS}
          title={morePathTitle ? morePathTitle : "More Paths"}
          onPress={handleMorePathPress}
          left={false}
        />
      </View>
      {children(selectedTab)}
    </>
  );
};
export default PathTabBar;
