import React from "react";
import { View, Text, FlatList, TouchableOpacity } from "react-native";
import { styles } from "./styles";
import Button from "components/Button";
import { default as ProgressImage } from "react-native-image-progress";
import { useRecoilValue } from "recoil";
import {
  LanguageData,
  LoggedInUserId,
} from "services/state";
import { ActivityIndicator } from "react-native-paper";
import Colors from "constants/Colors";
import { LanguageTranslation } from "utils/LanguageData";
import WhoCompleted from "screens/ActionScreen/components/WhoCompleted";
import TrackPatners from "components/TrackPatners";
import Typography from "constants/Typography";
import { GET_USER_JOINED_TRACKS } from "modules/Program";
import { useQuery } from "@apollo/client";
import global from "services/global";
import { LinearGradient } from "expo-linear-gradient";

interface Props {
  navigation: any;
  allTracksLoading: any;
  actionList: any;
  screen: any;
  setTrackExist: any;
  header:any;
  empty:any;
}
const Morepathdummy: React.FC<Props> = ({
  navigation,
  allTracksLoading,
  actionList,
  screen,
  setTrackExist,
  header,
  empty
}) => {
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const { data: userJoinedData } = useQuery(GET_USER_JOINED_TRACKS, {
    variables: { userId: loggedInUserId },
    fetchPolicy: "no-cache",
  });


  const handleNavigation = (item: any) => {
    const trackIds = [
      ...new Set(
        userJoinedData?.userTracks?.nodes?.map((item: any) => item?.trackId)
      ),
    ];

    if(screen){
      global.navigation_tap = screen;
    }
    global.previous_screen = "action_tab";
    let data = trackIds?.find((trackID) => trackID === item?.id);
    global.meTabClicked = true;
    if (data) {
      navigation.navigate("ProgramsDetail", {
        trackId: item?.id,
        ownerId: item?.ownerId,
        trackItem: item,
      });
    } else {
      navigation.navigate("PathPreview", {previousScreen: true, trackId: item?.id, GroupsData: "" });
    }
  };

  const getPartnerUser = (item: any, String: string) => {
    let array: any = [];
    if (String === "TrackPatners") {
      if (item?.owner?.profilePicture) {
        array.push({ ...item?.owner, id: item?.ownerId });
        item?.partnerTrue?.nodes?.map((a: any, index: any) => {
          if (index < 3) array.push({ ...a.user, id: a.id });
        });
      } else {
        item?.partnerTrue?.nodes?.map((a: any) =>
          array.push({ ...a.user, id: a.id })
        );
      }
    } else {
      item?.userTracks?.nodes?.map((a: any) =>
        array.push({ ...a.user, id: a.id })
      );
    }
    return array;
  };
  return (
    <View>
      {allTracksLoading ? (
        <ActivityIndicator
          color={Colors.boldGreenGround}
          style={{ paddingTop: 15 }}
        />
      ) : (
        <FlatList
          horizontal={screen?true:false}
          data={actionList|| []}
          bounces={false}
          ListHeaderComponent={header}
          ListEmptyComponent={empty}
          contentContainerStyle={
            screen ? styles.Track_Container : styles.track_container_2
          }
          keyExtractor={(item: { id: string }) => item?.id}
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }: any) => (
            <TouchableOpacity
              onPress={() => handleNavigation(item)}
              style={screen?[styles.morePathMainContainer_2]:[styles.morePathMainContainer,]}
            >
              <View style={styles.morePathSubContainer}>
                <View>
                  <ProgressImage
                    renderIndicator={() => (
                      <ActivityIndicator color={Colors.primaryGround900} />
                    )}
                    style={styles.morePathImage}
                    source={{ uri: item?.photo?.url }}
                    borderTopLeftRadius={11}
                    borderTopRightRadius={11}
                  />
                  <LinearGradient
                    style={styles.gradientforpathcard}
                    locations={[0, 1]}
                    colors={["#0c0c0b99", "#00000010"]}
                    start={{ x: 0, y: 0.01 }}
                    end={{ x: 0, y: 0.7 }}
                  ></LinearGradient>
                </View>
                <View style={{ flexDirection: "column" }}>
                  <View>
                    <TrackPatners
                      labelStyle={[
                        {
                          color: Colors.boldBlue,
                          textTransform: "capitalize",
                        },
                        Typography.memberText,
                      ]}
                      completors={getPartnerUser(item, "TrackPatners")}
                      members
                      totalCount={item?.userTracks?.totalCount ?? 0}
                    />
                  </View>
                </View>
                <View style={{ paddingHorizontal: 24,marginTop:10 }}>
                    <WhoCompleted
                      labelStyle={[
                        {
                          color: Colors.primaryGround900,
                          textTransform: "capitalize",
                        },
                        Typography.forget_passoword,
                      ]}
                      completors={getPartnerUser(item, "WhoCompleted")}
                      members
                      trackstyle={true}
                      totalCount={item?.userTracks?.totalCount ?? "undefined"}
                    />
                </View>
                <Text numberOfLines={2} style={styles.morePathTitle}>
                  {item?.name}
                </Text>
                <Text style={styles.morePathDescription} numberOfLines={2}>
                  {item?.localeStrings?.description}
                </Text>
              </View>
              <View style={screen?styles.Learn_more:{}}>
                <Button
                  onPress={() => handleNavigation(item)}
                  style={styles.morePathBtn}
                  label={LanguageTranslation("Learn_more", language)}
                />
              </View>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
};
export default Morepathdummy;
