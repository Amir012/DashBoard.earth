import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { styles } from "./styles";
import Trajectory from "assets/svg/trajectory.svg";
import Swiper from "react-native-swiper";
import Colors from "constants/Colors";
import { DisplayNameProfile } from "utils/DisplayNameProfile";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilState, useRecoilValue } from "recoil";
import { LanguageData, LoggedInUserId } from "services/state";
import { default as ProgressImage } from "react-native-image-progress";
import { ActivityIndicator } from "react-native-paper";
import { useSegment } from "hooks/useSegment";
import { analytics } from "services/analytics";

interface Props {
  data?: any;
  navigation?: any;
  trackName?: string;
}

const SocialCard: React.FC<Props> = ({ data, navigation, trackName }) => {
  const language = useRecoilState(LanguageData);
  const [socialData, setSocialData] = useState([]);
  const daysAgo = LanguageTranslation("DAYS_AGO", language[0]);
  const AdayAgo = LanguageTranslation("A_DAY_AGO", language[0]);
  const getUserID = useRecoilValue(LoggedInUserId);
  const { Segment } = useSegment();
  const DaysDifference = (item: any) => {
    const secondDate: any = new Date();
    const oneDay = 24 * 60 * 60 * 1000;
    const firstDate: any = new Date(item?.updatedAt);
    return Math.round(Math.abs((secondDate - firstDate) / oneDay));
  };

  useEffect(() => {
    const dataArray: any = [];    
    if (data?.userActions?.nodes?.length > 0) {
      data?.userActions?.nodes?.map((actionData: any) => {
        if (
          actionData?.action?.impactsByActionImpactActionIdAndImpactId?.nodes
            ?.length > 0
        ) {
          actionData?.action?.impactsByActionImpactActionIdAndImpactId?.nodes?.map(
            (items: any) => dataArray.push(actionData)
          );
        }
      });
      setSocialData(dataArray);
    }
  }, [data]);

  const getImpacts = (item: any) => {
    if (
      item?.action?.impactsByActionImpactActionIdAndImpactId?.nodes?.length > 0
    ) {
      const [first] =
        item?.action?.impactsByActionImpactActionIdAndImpactId?.nodes;
      return first;
    }
  };
  const handleNavigation = (item: any) => {
    analytics.track("social_feed_tap", {
      track_name: item?.track?.name,
    });
    Segment?.cio?.track(getUserID, {
      name: "social_feed_tap",
      data: {
        track_name: item?.track?.name,
      },
    });
    navigation.navigate("ActionScreen", {
      trackTitle: item?.track?.name,
      id: item?.action?.id,
      trackId: item?.track?.id,
      ownerId: item?.action?.ownerId,
      dataTags: item?.action?.dataTags,
      actionTitle: item?.action?.title,
    });
  };
  const handleIndexChanged = () => {
    analytics.track("social_feed_swipe", {
      track_name: trackName,
    });
    Segment?.cio?.track(getUserID, {
      name: "social_feed_swipe",
      data: {
        track_name: trackName,
      },
    });
  };
  return (
    <>
      {socialData?.length > 0 ? (
        <>
          <View style={styles.socialMargin}>
            <Text style={styles.socialTitle}>
              {LanguageTranslation("COMMUNITY_FEED_TITLE", language[0])}
            </Text>
            <Text style={styles.socialDes}>
              {LanguageTranslation("COMMUNITY_FEED_SUB_TITLE", language[0])}
            </Text>
          </View>
          <Swiper
            activeDotColor={Colors.newGroundGreen}
            height='100%'
            autoplay={true}
            onScrollBeginDrag={handleIndexChanged}
          >
            {socialData
              ? socialData?.map((item: any, index: any) => {
                  return (
                    <TouchableOpacity
                      key={item?.action?.id}
                      onPress={() => handleNavigation(item)}
                      style={styles.socialCard}
                    >
                      <View
                        style={{
                          paddingHorizontal: 13,
                          width: '28%',
                          alignSelf: "center",
                        }}
                      >
                        {item?.user?.profilePicture?.url ? (
                          <ProgressImage
                            renderIndicator={() => (
                              <ActivityIndicator
                                color={Colors.warmNaturalType}
                              />
                            )}
                            style={styles.socialImg}
                            source={{ uri: item?.user?.profilePicture?.url }}
                            borderRadius={100}
                          />
                        ) : (
                          <View style={[styles.socialDisplayName]}>
                            <Text style={styles.socialDisplayText}>
                              {`${DisplayNameProfile(item?.user)}`}
                            </Text>
                          </View>
                        )}
                        <Text style={styles.socialName}>
                          {item?.user?.displayName}
                        </Text>
                      </View>
                      <View style={{ paddingRight: 13, flex: 1 }}>
                        {DaysDifference(item) === 1 ? (
                          <Text style={styles.socialTime}>{`${AdayAgo?.replace(
                            "(X)",
                            ""
                          )}`}</Text>
                        ) : DaysDifference(item) === 0 ? (
                          <Text style={styles.socialTime}>{`Today`}</Text>
                        ) : (
                          <Text style={styles.socialTime}>
                            {` ${DaysDifference(item)} ${daysAgo?.replace(
                              "(X)",
                              ""
                            )}`}
                          </Text>
                        )}
                        <Text style={styles.socialDetail} numberOfLines={2}>
                          {item?.action?.localeStrings?.activityFeedText}
                        </Text>
                        {getImpacts(item) && (
                          <View style={styles.socialRowView}>
                            <Trajectory />
                            <Text style={styles.socialImpact} numberOfLines={2}>
                              {getImpacts(item)?.impactUnitValue}{" "}
                              {getImpacts(item)?.localeStrings?.description}
                            </Text>
                          </View>
                        )}
                      </View>
                    </TouchableOpacity>
                  );
                })
              : null}
          </Swiper>
        </>
      ) : null}
    </>
  );
};
export default SocialCard;
