import React, { useEffect } from "react";
import {
  View,
  Text,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  Image,
} from "react-native";
import { styles } from "./styles";
import Union from "assets/svg/Union.svg";
import Button from "components/Button";
import { LanguageTranslation } from "utils/LanguageData";
import { LanguageData, LoggedInUserId } from "services/state";
import { useRecoilValue } from "recoil";
import { ActivityIndicator } from "react-native-paper";
import { default as ProgressImage } from "react-native-image-progress";
import WhoCompleted from "../../../components/WhoCompleted";
import TrackPatners from "../../../components/TrackPatners";
import Colors from "constants/Colors";
import { useSegment } from "hooks/useSegment";
import { analytics } from "services/analytics";
import Typography from "constants/Typography";

interface Props {
  programList: any;
  loading: boolean;
  navigation: any;
  GroupsData: any;
}

const MorePathTab: React.FC<Props> = ({
  programList,
  loading,
  navigation,
  GroupsData,
}) => {
  const language = useRecoilValue(LanguageData);
  const subTitle = LanguageTranslation("ALL_PATHS_SUBTITLE", language);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const { Segment } = useSegment();
  const morePathTitle = LanguageTranslation("MORE_PATHS_ALL_PATHS", language);
  const morePathCheckBack = LanguageTranslation(
    "MORE_PATHS_CHECK_BACK",
    language
  );
  let totalCount = 10;
  useEffect(() => {
    analytics.track("Visited More Paths");
    Segment?.cio?.track(loggedInUserId, { name: "Visited More Paths" });
  }, []);

  const handleNavigation = (item: any) => {
    analytics.track("navigation - programs preview", {
      $track_name: item?.name,
      $path_owner_name: item?.owner?.displayName
    });
    Segment?.cio?.track(loggedInUserId, {
      name: "navigation - programs preview",
      data: {
        'Track Name': item?.name,
        'Path Owner Name': item?.owner?.displayName
      },
    });
    analytics.track("Visited Path Preview", {
      $track_name: item?.localeStrings?.name,
    });
    Segment?.cio?.track(loggedInUserId, {
      name: "Visited Path Preview",
      data: {
        $track_name: item?.localeStrings?.name,
      },
    });
    navigation.navigate("PathPreviewScreenTab", { param: item, GroupsData });
  };

  const EmptyComponent = () => {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: Colors.waterGreen,
          justifyContent: "space-between",
        }}
      >
        <View>
          <View style={styles.morePathRowView}>
            <Text style={styles.morePathHeadingText}>
              {subTitle ? subTitle : "WHAT’S A PATH?"}
            </Text>
            <Union />
          </View>
          <Text style={styles.emptyText}>
            {morePathTitle
              ? morePathTitle
              : `WOW! YOU’VE JOINED ALL \nOF THE PATHS AVAILABLE IN \nYOUR AREA.`}
          </Text>
          <Text style={styles.emptyTextOne}>
            {morePathCheckBack
              ? morePathCheckBack
              : `CHECK BACK TO SEE WHEN NEW PATHS ARE ADDED.`}
          </Text>
        </View>
        <Image
          style={styles.emptyImage}
          source={require("../../../assets/images/emptyPath.png")}
        />
      </View>
    );
  };



  const getPartnerUser = (item: any, String: string) => {
    let array: any = [];
    if (String === "TrackPatners") {
      item?.partnerTrue?.nodes?.map((a: any) =>
        array.push({ ...a.user, id: a.id })
      );
    } else {
      item?.userTracks?.nodes?.map((a: any) =>
        array.push({ ...a.user, id: a.id })
      );
    }
    return array;
  };

  const checkSvg = (item:any) =>{
    return item?.icon?.url.substr(
      item?.icon?.url.length - 3
  )};


  return (
    <SafeAreaView style={styles.morePathMain}>
      {loading ? (
        <ActivityIndicator
          style={{ justifyContent: "center", flex: 1 }}
          color={Colors.boldGreenGround}
        />
      ) : (
        <>
          {programList?.length > 0 ? (
            <View style={styles.morePathScroll}>
              <FlatList
                data={programList}
                bounces={false}
                contentContainerStyle={{ paddingBottom: 24 }}
                keyExtractor={(item: { id: string }) => item.id}
                showsVerticalScrollIndicator={false}
                renderItem={({ item }: any) => (
                  <TouchableOpacity
                    onPress={() => handleNavigation(item)}
                    style={styles.morePathMainContainer}
                  >
                    <View style={styles.morePathSubContainer}>
                      <ProgressImage
                        renderIndicator={() => (
                          <ActivityIndicator color={Colors.boldGreenGround} />
                        )}
                        style={styles.morePathImage}
                        source={{ uri: item?.photo?.url }}
                        borderTopLeftRadius={15}
                        borderTopRightRadius={15}
                      />
                      <View style={{ flexDirection: "row" }}>
                        <View style={{ width: "70%" }}>
                        {item?.partnerTrue?.nodes?.length <= 0 ? 
                        <>
                      {item?.icon?.url || item?.photo?.url ? (
                          <View style={styles.indicatorView}>
                              {checkSvg(item) != "svg" && checkSvg(item) != undefined ? (
                                <ProgressImage
                                  renderIndicator={() => (
                                    <ActivityIndicator color={Colors.warmNaturalType} />
                                  )}
                                  borderRadius={100}
                                  style={styles.animatedImage}
                                  source={{ uri: item?.icon?.url }}
                                />
                              ) : (
                                <ProgressImage
                                  renderIndicator={() => (
                                    <ActivityIndicator color={Colors.warmNaturalType} />
                                  )}
                                  borderRadius={100}
                                  style={[styles.animatedImage]}
                                  source={{ uri: item?.photo?.url }}
                                />
                              )}
                          </View>
                        ) : null}
                        </>:null}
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
                            totalCount={
                              item?.userTracks?.totalCount ?? "undefined"
                            }
                          />
                        </View>
                        <WhoCompleted
                          labelStyle={[
                            {
                              color: Colors.boldBlue,
                              textTransform: "capitalize",
                            },
                            Typography.memberText,
                          ]}
                          completors={getPartnerUser(item, "WhoCompleted")}
                          members
                          totalCount={
                            item?.userTracks?.totalCount ?? "undefined"
                          }
                        />
                      </View>

                      <Text style={styles.morePathTitle}>
                        {item?.localeStrings?.name}{" "}
                      </Text>
                      <Text
                        style={styles.morePathDescription}
                        numberOfLines={3}
                      >
                        {item?.localeStrings?.description}{" "}
                      </Text>
                    </View>
                    <Button
                      onPress={() => handleNavigation(item)}
                      style={styles.morePathBtn}
                      label={LanguageTranslation("Learn_more", language)}
                    />
                    {item?.new ? (
                      <View style={styles.morePathNewView}>
                        <Text style={styles.morePathNewtext}>new</Text>
                      </View>
                    ) : null}
                  </TouchableOpacity>
                )}
              />
            </View>
          ) : loading && programList ? null : (
            <EmptyComponent />
          )}
        </>
      )}
    </SafeAreaView>
  );
};
export default MorePathTab;
