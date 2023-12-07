import React, { useEffect } from "react";
import {
  View,
  Text,
  FlatList,
} from "react-native";
import { styles } from "./styles";
import { useRecoilValue, useSetRecoilState } from "recoil";
import Button from "components/Button";
import {
  actionDetailOpen,
  afterAuthDataState,
  LanguageData,
  TrackId,
  userActionState,
} from "services/state";
import { LanguageTranslation } from "utils/LanguageData";
import global from "services/global";
import ProgramActionCard from "screens/ProgramsDetailView/components/ProgramActionCard";
import Colors from "constants/Colors";
import { ActivityIndicator } from "react-native-paper";

interface Props {
  navigation: any;
  tracksList: any;
  allActionLoading: any;
  screen: any;
  home: any;
  afterAuthActionNavigation: any;
}
const TreeListComponent: React.FC<Props> = ({
  navigation,
  tracksList,
  allActionLoading,
  screen,
  home,
  afterAuthActionNavigation,
}) => {
  const setTrackId = useSetRecoilState(TrackId);
  const language = useRecoilValue(LanguageData);
  const setActionDetailOpen = useSetRecoilState(actionDetailOpen);
  const setUserAction = useSetRecoilState(userActionState);
  const authData = useRecoilValue(afterAuthDataState);
  useEffect(() => {
    if (afterAuthActionNavigation && authData) {
      handleNavigation(authData);
    }
  });
  const handleNavigation = (item: any) => {
    setTrackId(item?.trackId);
    setUserAction(true);
    global.navigation_tap = screen;
    if (global.navigation_tap === "HomeScreen") {
      global.previous_screen = "home_tab";
    } else {
      global.previous_screen = "action_tab";
    }
    setActionDetailOpen(false);
    navigation.navigate("TreeActionScreen", {
      trackId: item?.trackId || item?.trackId,
      id: item?.action?.id || item?.actionId,
      screen: home,
      navigation_screen: screen,
    });
  };

  const isempty = () => {
    if (home === false) {
      return (
        <View style={styles.emptyListView}>
          <Text style={styles.emptylisttext}>
            It looks like we don’t have any actions that fit your search! Check
            out the paths below, or change your filters to explore other
            options.{" "}
          </Text>
        </View>
      );
    } else {
      return (
        <View style={styles.emptyListContainer}>
          <View style={styles.emptyListViewHome}>
            <Text style={styles.emptylisttextHome}>
              {LanguageTranslation(
                "FEATURED_ACTION_SCREEN_EMPTY_STATE",
                language
              )}
            </Text>
            <Button
              style={styles.congratsBtn}
              label={LanguageTranslation(
                "FEATURED_ACTION_SCREEN_EMPTY_STATE_EXPLORE",
                language
              )}
              labelStyle={styles.ActionExplorebtn}
              onPress={() => {
                navigation.navigate("ActionScreenNew");
              }}
            />
          </View>
        </View>
      );
    }
  };

  return (
    <View>
       {allActionLoading ? (
        <ActivityIndicator
          color={Colors.boldGreenGround}
          style={{ height:200 }}
        />
      ) : (
      <FlatList
        horizontal
        data={tracksList || []}
        ListEmptyComponent={isempty}
        bounces={false}
        contentContainerStyle={styles.actionList}
        keyExtractor={(item: { id: string }) => item?.id}
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }: any) => (
          <>
            {item?.action ? (
              <ProgramActionCard
                containerStyle={{ width: 273, marginHorizontal: 8 }}
                action={item?.action}
                onPress={() => handleNavigation(item)}
              />
            ) : null}
          </>
        )}
      />
      )}
    </View>
  );
};
export default TreeListComponent;
