import React from "react";
import { View, Text, FlatList, TouchableOpacity } from "react-native";
import { mdStyles, styles } from "./styles";
import { default as ProgressImage } from "react-native-image-progress";
import { ActivityIndicator } from "react-native-paper";
import Colors from "constants/Colors";
import { useRecoilValue, useSetRecoilState } from "recoil";
import { actionDetailOpen, LanguageData, TrackId, userActionState } from "services/state";
import RegularText from "components/RegularText";
import Typography from "constants/Typography";
import { LanguageTranslation } from "utils/LanguageData";
import global from "services/global";

interface Props {
  navigation: any;
  tracksList: any;
  allActionLoading: any;
  screen: any;
}
const TreeListComponent: React.FC<Props> = ({
  navigation,
  tracksList,
  allActionLoading,
  screen,
}) => {
  const setTrackId = useSetRecoilState(TrackId);
  const language = useRecoilValue(LanguageData);
  const setActionDetailOpen = useSetRecoilState(actionDetailOpen);
  const setUserAction = useSetRecoilState(userActionState);

  const handleNavigation = (item: any) => {
    setTrackId(item?.trackId);
    setUserAction(true);
    global.navigation_tap = screen;
  if(global.navigation_tap==="HomeScreen")
  {
    global.previous_screen="home_tab"
  }
  else{
      global.previous_screen="action_tab"
  }
  setActionDetailOpen(false)
    navigation.navigate("ActionScreen", {
      id: item?.action?.id,
    });
  };
  const getStatusForAction = (useractionsData: any) => {
    let index = 0;
    if (
      useractionsData?.length > 1 &&
      useractionsData[0]?.complete === false &&
      useractionsData[0]?.actionStarted === null
    ) {
      index = 1;
    }

    if (useractionsData?.length > 0) {
      let actionData = useractionsData[index];
      if (actionData) {
        if (actionData?.action?.selfVerifiable === false) {
          if (actionData?.complete === false) {
            if (actionData?.actionStarted !== null) {
              return (
                <View style={{ height: 47, justifyContent: "center" }}>
                  <RegularText
                    style={[
                      styles.programActionButtonText,
                      Typography.Label,
                      { color: Colors.black },
                    ]}
                  >
                    {LanguageTranslation("RETURN_AND_FINISH", language)}
                  </RegularText>
                </View>
              );
            }
          } else {
            if (actionData?.verified === false) {
              if (actionData?.rejected === false) {
                return (
                  <View style={{ height: 47, justifyContent: "center" }}>
                    <RegularText
                      style={[
                        styles.programActionButtonText,
                        Typography.Label,
                        { color: Colors.black },
                      ]}
                    >
                      {LanguageTranslation("ACTION_COMPLETE_PENDING", language)}
                    </RegularText>
                  </View>
                );
              } else {
                return (
                  <View style={{ height: 47, justifyContent: "center" }}>
                    <RegularText
                      style={[styles.programActionButtonText, Typography.Label]}
                    >
                      Needs Follow up
                    </RegularText>
                  </View>
                );
              }
            } else {
              return (
                <View style={{ height: 47, justifyContent: "center" }}>
                  <RegularText
                    style={[styles.programActionButtonText, Typography.Label]}
                  >
                    Verified
                  </RegularText>
                </View>
              );
            }
          }
        } else {
          if (actionData?.complete === false) {
            if (actionData?.actionStarted !== null) {
              return (
                <View style={{ height: 47, justifyContent: "center" }}>
                  <RegularText
                    style={[
                      styles.programActionButtonText,
                      Typography.Label,
                      { color: Colors.black },
                    ]}
                  >
                    {LanguageTranslation("RETURN_AND_FINISH", language)}
                  </RegularText>
                </View>
              );
            }
          } else {
            return (
              <View style={{ height: 47, justifyContent: "center" }}>
                <RegularText
                  style={[styles.programActionButtonText, Typography.Label]}
                >
                  {LanguageTranslation("COMPLETED", language)}
                </RegularText>
              </View>
            );
          }
        }
      }
    }
  };

  const getColorForAction = (useractionsData: any) => {
    let index = 0;
    if (
      useractionsData?.length > 1 &&
      useractionsData[0]?.complete === false &&
      useractionsData[0]?.actionStarted === null
    ) {
      index = 1;
    }
    if (useractionsData?.length > 0) {
      let actionData = useractionsData[index];
      if (actionData) {
        let colorIs = "transparent";
        if (actionData?.action?.selfVerifiable === false) {
          if (actionData?.complete === false) {
            if (actionData?.actionStarted !== null) {
              colorIs = Colors.accentCoral;
            }
          } else {
            if (actionData?.verified === false) {
              if (actionData?.rejected === false) {
                colorIs = Colors.lightYellow;
              } else {
                colorIs = Colors.milanoRed;
              }
            } else {
              colorIs = Colors.newGroundGreen;
            }
          }
        } else {
          if (actionData?.complete === false) {
            if (actionData?.actionStarted !== null) {
              colorIs = Colors.accentCoral;
            }
          } else {
            colorIs = Colors.mainlyBlue;
          }
        }
        return colorIs;
      }
    }
  };

  const isempty = () => {
    return (
      <View style={styles.emptyListView}>
        <Text style={styles.emptylisttext}>
          It looks like we don’t have any actions that fit your search! Check
          out the paths below, or change your filters to explore other options.{" "}
        </Text>
      </View>
    );
  };

  return (
    <View>
      {allActionLoading ? (
        <ActivityIndicator
          color={Colors.boldGreenGround}
          style={{ paddingTop: 15 }}
        />
      ) : (
        <FlatList
          horizontal
          data={tracksList || []}
          ListEmptyComponent={isempty}
          bounces={false}
          contentContainerStyle={{ paddingHorizontal: 10 }}
          keyExtractor={(item: { id: string }) => item?.id}
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }: any) => (
            <>
              {item?.action ? (
                <TouchableOpacity
                  style={{ marginHorizontal: 10 }}
                  onPress={() => handleNavigation(item)}
                >
                  <View
                    style={[styles.morePathMainContainer, { borderRadius: 9 }]}
                  >
                    <ProgressImage
                      renderIndicator={() => (
                        <ActivityIndicator color={Colors.boldGreenGround} />
                      )}
                      style={styles.morePathImage}
                      source={{
                        uri: item?.action?.photo?.url,
                      }}
                      borderRadius={9}
                    />
                    <Text style={styles.morePathTitle} numberOfLines={2}>
                      {item?.action?.localeStrings?.title}
                    </Text>
                    <RegularText
                      style={[Typography.Bodyregular, {marginTop:10, paddingHorizontal:25, color: Colors.white }]}
                      numberOfLines={3}
                    >
                      {item?.action?.localeStrings?.discoveryDescription}
                    </RegularText>
                  </View>
                  <View
                    style={{
                      width: 273,
                      height: 50,
                      marginTop: -6,
                      borderBottomRightRadius: 9,
                      borderBottomLeftRadius: 9,
                      backgroundColor: getColorForAction(
                        item?.action?.userActions?.nodes
                      ),
                    }}
                  >
                    {getStatusForAction(item?.action?.userActions?.nodes)}
                  </View>
                </TouchableOpacity>
              ) : null}
            </>
          )}
        />
      )}
    </View>
  );
};
export default TreeListComponent;
