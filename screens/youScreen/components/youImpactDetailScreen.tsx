import React, { useCallback, useEffect, useState } from "react";
import {
  Text,
  View,
  Image,
  FlatList,
  TouchableOpacity,
  NativeSyntheticEvent,
  NativeScrollEvent,
  Platform,
  Share,
} from "react-native";
import Constants from "expo-constants";
import { mdStyles, styles } from "./styles";
import Markdown from "react-native-markdown-display";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue } from "recoil";
import { LanguageData, LoggedInUserId } from "services/state";
import { AntDesign } from "@expo/vector-icons";
import Arrow_Vector from "assets/svg/arrow_vector.svg";
import CustomYouButton from "./CustomYouButton";
import Colors from "constants/Colors";
import { countValue } from "screens/ProgramsDetailView/ProgramRefectorFunction";
import TitleText from "components/TitleText";
import Typography from "constants/Typography";
import ArrowRight from "assets/svg/arrow-right-new.svg";
import VersionThreeCard from "./versionThreeCard";
import { useSegment } from "hooks/useSegment";
import { analytics } from "services/analytics";
import {
  getColorForThirdIndex,
  getImpactDiscription,
  getImpactDiscription1_,
  getIMpactTag1_1List,
  getImpactType,
  getImpactUnitValue,
  getImpactUnitValue1_2,
  getImpactUnitValue1_3,
  setMoreInfofunc,
} from "../hooks/youScreenFun";
import Button from "components/Button";
import { useNavigation } from "@react-navigation/native";

interface Props {
  currentUserData: any;
  onPressSavedAction: any;
  onPressAction: any;
  impactData1_1: any;
  impactData1_2: any;
  impactData1_3: any;
  impactData: any;
  handlePressMyPath: any;
  totalSavedAction: any;
}

const YouImpactDetailScreen: React.FC<Props> = ({
  currentUserData,
  onPressSavedAction,
  onPressAction,
  impactData1_1,
  impactData1_2,
  impactData1_3,
  impactData,
  handlePressMyPath,
  totalSavedAction,
}) => {
  const language = useRecoilValue(LanguageData);
  const { Segment } = useSegment();
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const [impactDataList, setImpactDataList] = useState([]);
  const [flatlistIndex, setFlatlistIndex] = useState(0);
  const ref = React.useRef<FlatList>(null);

  const navigation = useNavigation();

  useEffect(() => {
    setImpactDataList(impactData);
  }, [impactData]);

  const moveTonextIndex = () => {
    analytics.track("you_impact_card_swipte");
    Segment?.cio?.track(loggedInUserId, { name: "you_impact_card_swipte" });
    if (flatlistIndex < impactDataList?.length - 1) {
      ref.current?.scrollToIndex({
        index: flatlistIndex + 1,
        viewPosition: 0.4,
        animated: true,
      });
      setFlatlistIndex(flatlistIndex + 1);
    }
  };

  const createDeepLLink = async () => {
    let user = {
      UserId: currentUserData?.getCurrentUser?.id,
    };
    const Response = await fetch(`https://api2.branch.io/v1/url`, {
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      method: "POST",
      body: JSON.stringify({
        branch_key:
          Constants?.manifest2?.extra?.expoClient?.extra?.branchApiKey ??
          Constants?.manifest?.extra?.branchApiKey,
        data: {
          admin_title: "refferal-" + loggedInUserId,
          feature: "referral",
          channel: "in-app",
          campaign: "referral",
          referringUserID: loggedInUserId,
          userObject: user,
          trackId: "",
        },
      }),
    });
    const { url } = await Response.json();
    if (Platform.OS === "android") {
      return Share.share({
        subject:
          LanguageTranslation("REFERRAL_LINK_TITLE_TEXT", language) ||
          "DashBoard Earth!",
        message:
          LanguageTranslation("REFERRAL_LINK_SHARE_PROMPT_TEXT", language) +
          "\n" +
          url,
      });
    } else {
      return Share.share({
        subject:
          LanguageTranslation("REFERRAL_LINK_TITLE_TEXT", language) ||
          "DashBoard Earth!",
        message:
          LanguageTranslation("REFERRAL_LINK_SHARE_PROMPT_TEXT", language) ||
          url,
        url,
      });
    }
  };

  const shareContentHandler = async () => {
    try {
      analytics.track("reffer_friend_clicked");
      Segment?.cio?.track(loggedInUserId, {
        name: "reffer_friend_clicked",
      });
      createDeepLLink();
    } catch (error) {
      console.log(error.message);
    }
  };

  const onScroll = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const slideSize = event.nativeEvent.layoutMeasurement.width;
      const index = event.nativeEvent.contentOffset.x / slideSize;
      const roundIndex = Math.round(index);
      setFlatlistIndex(roundIndex);
    },
    []
  );

  const handleSwipeAnalytics = () => {
    analytics.track("you_impact_card_swipte");
    Segment?.cio?.track(loggedInUserId, { name: "you_impact_card_swipte" });
  };

  const handleSettingNavigation = () => {
    navigation.navigate("UserSettingScreen");
  };

  return (
    <View style={{ backgroundColor: "#FFF" }}>
      <View
        style={{
          paddingHorizontal: 26,
        }}
      >
        {totalSavedAction > 0 && impactDataList?.length < 0 && (
          <View style={styles.listHeaderComponent}>
            <View>
              <Text style={styles.versionThreeTitle}>
                {LanguageTranslation("YOUR_IMPACTS", language)}
              </Text>
            </View>
            <View style={{ paddingTop: 8 }}>
              <Text style={styles.versionThreeDes}>
                {LanguageTranslation(
                  "YOU_PAGE_YOUR_IMPACTS_DESCRIPTION",
                  language
                )}
              </Text>
            </View>
          </View>
        )}
        {impactDataList?.length > 0 ? (
          <>
            <View style={styles.versionThreeGifView}>
              <Image
                style={{ height: "100%", width: "100%", borderRadius: 15 }}
                resizeMode="contain"
                source={require("../../../assets/images/Gif.gif")}
              />
            </View>
            <View style={styles.listHeaderComponent}>
              <Text style={styles.versionThreeTitle}>
                {LanguageTranslation("YOUR_IMPACTS", language)}
              </Text>
              <View style={{ paddingTop: 8 }}>
                <Text style={styles.versionThreeDes}>
                  {LanguageTranslation("YOUR_IMPACT_TEXT", language)}
                </Text>
              </View>
            </View>
            <View style={{ flexDirection: "row" }}>
              <FlatList
                ref={ref}
                onScrollBeginDrag={handleSwipeAnalytics}
                onScroll={onScroll}
                data={impactDataList || []}
                horizontal={true}
                showsHorizontalScrollIndicator={false}
                renderItem={({ item, index }) => (
                  <>
                    <View
                      style={[
                        styles.impactView,
                        {
                          height: !item?.show ? 390 : undefined,
                          backgroundColor: getColorForThirdIndex(index + 1),
                        },
                      ]}
                    >
                      <Text style={styles.impactThemeText}>
                        {getImpactType(item)}
                      </Text>
                      <View style={styles.impactHorizontalBorder} />
                      <Text style={styles.impactUnitText}>
                        {getImpactUnitValue(item)}
                      </Text>
                      <Text style={styles.impectDes}>
                        {getImpactDiscription(item, "discription")}
                      </Text>
                      <View style={styles.impactHorizontalBorderOne} />
                      {getImpactUnitValue1_2(item, impactData1_2) > 0 ||
                      getImpactUnitValue1_3(item, impactData1_3) > 0 ? (
                        <View>
                          <Text style={styles.impactThemeText}>
                            {LanguageTranslation(
                              "THATS_EQUIVALENT_TO",
                              language
                            )}
                          </Text>
                          <View style={styles.impactHorizontalBorderOne} />
                          <View style={styles.impactRowView}>
                            <View style={styles.BoxStyle}>
                              {getImpactUnitValue1_2(item, impactData1_2) >
                                0 && (
                                <>
                                  <TitleText style={[styles.impact1_2]}>
                                    {getImpactUnitValue1_2(item, impactData1_2)}
                                  </TitleText>
                                  <TitleText
                                    style={[
                                      styles.smallTextTilte,
                                      Typography.Label,
                                    ]}
                                    numberOfLines={2}
                                  >
                                    {getImpactDiscription1_("2", item)}
                                  </TitleText>
                                </>
                              )}
                            </View>
                            <View style={styles.impactVerticalBorderOne} />
                            <View style={styles.BoxStyle}>
                              {getImpactUnitValue1_3(item, impactData1_3) >
                                0 && (
                                <>
                                  <TitleText style={[styles.impact1_3]}>
                                    {getImpactUnitValue1_3(item, impactData1_3)}
                                  </TitleText>
                                  <TitleText
                                    style={[
                                      styles.smallTextTilte,
                                      Typography.Label,
                                    ]}
                                    numberOfLines={2}
                                  >
                                    {getImpactDiscription1_("3", item)}
                                  </TitleText>
                                </>
                              )}
                            </View>
                          </View>
                        </View>
                      ) : (
                        <VersionThreeCard
                          impactData={item}
                          styleProp={{
                            backgroundColor: getColorForThirdIndex(index + 1),
                          }}
                        />
                      )}
                      <View style={styles.impactHorizontalBorderTwo} />
                      <TouchableOpacity
                        onPress={() => {
                          setImpactDataList(
                            setMoreInfofunc(
                              index,
                              item,
                              impactData,
                              analytics,
                              Segment,
                              loggedInUserId
                            )
                          );
                        }}
                        style={{
                          flexDirection: "row",
                          justifyContent: "center",
                        }}
                      >
                        <Text style={styles.moreInfo}>
                          {LanguageTranslation("MORE_INFO", language)}
                        </Text>
                        {!item?.show ? (
                          <AntDesign
                            style={styles.dropdownIcon}
                            name="down"
                            size={20}
                          />
                        ) : (
                          <AntDesign
                            style={styles.dropdownIcon}
                            name="up"
                            size={20}
                          />
                        )}
                      </TouchableOpacity>
                      {item?.show ? (
                        <>
                          <Text style={styles.moreInfoDes}>
                            {LanguageTranslation(
                              "YOU_PAGE_IMPACT_MORE_INFO_TEXT",
                              language
                            )}
                          </Text>
                          {getIMpactTag1_1List(item, impactData1_1)?.map(
                            (item) => {
                              return (
                                <View key={item?.id}>
                                  {countValue(item?.impactUnitValue) !== 0 ? (
                                    <>
                                      <Text style={styles.actionName}>
                                        {item?.actionTitle}
                                      </Text>
                                      <View style={styles.impactRowView1_1}>
                                        <TitleText
                                          style={[
                                            styles.youImpact1_2,
                                            { fontSize: 26 },
                                          ]}
                                        >
                                          {countValue(item?.impactUnitValue)}
                                        </TitleText>
                                        <View
                                          style={styles.impactVerticalBorderOne}
                                        />
                                        <TitleText
                                          style={[
                                            styles.smallTextTilte1_1,
                                            Typography.Label,
                                          ]}
                                          numberOfLines={2}
                                        >
                                          {item?.impact?.description}
                                        </TitleText>
                                      </View>
                                      <View style={styles.sourceImpact}>
                                        <Arrow_Vector />
                                        <Markdown style={mdStyles}>
                                          {item?.impact?.richDescription || ""}
                                        </Markdown>
                                      </View>
                                      <View
                                        style={styles.impactHorizontalBorderOne}
                                      />
                                    </>
                                  ) : null}
                                </View>
                              );
                            }
                          )}
                        </>
                      ) : null}
                    </View>
                  </>
                )}
              />
              <View style={styles.arrow_impact}>
                <TouchableOpacity onPress={moveTonextIndex}>
                  {flatlistIndex !== impactDataList?.length - 1 && (
                    <ArrowRight />
                  )}
                </TouchableOpacity>
              </View>
            </View>
          </>
        ) : (
          <View style={styles.listHeaderComponent}>
            <Text style={styles.versionThreeTitle}>
              {LanguageTranslation("YOUR_IMPACTS", language)}
            </Text>
            <View style={{ paddingTop: 8 }}>
              <Text style={styles.versionThreeDes}>
                {LanguageTranslation(
                  "YOU_PAGE_YOUR_IMPACTS_DESCRIPTION",
                  language
                )}
              </Text>
            </View>
          </View>
        )}
      </View>
      <View style={{ marginVertical: 40 }}>
        <CustomYouButton
          containerStyle={{ marginTop: 20, backgroundColor: "#F6F7F7" }}
          source={require("../../../assets/images/savedAction.png")}
          title={LanguageTranslation("saved_actions", language)}
          description={LanguageTranslation("SAVED_ACTIONS_SUBTITLE", language)}
          onPress={onPressSavedAction}
        />
        <CustomYouButton
          containerStyle={{
            marginTop: 20,
            backgroundColor: "#F6F7F7",
          }}
          source={require("../../../assets/images/Bookmark.png")}
          title={LanguageTranslation("ACTIONS_YOU_HAVE_TAKEN", language)}
          description={LanguageTranslation(
            "ACTIONS_YOU_HAVE_TAKEN_SUBTITLE",
            language
          )}
          onPress={onPressAction}
        />
        <CustomYouButton
          containerStyle={{
            marginTop: 20,
            backgroundColor: "#F6F7F7",
          }}
          source={require("../../../assets/images/Bookmark.png")}
          title={LanguageTranslation("PROFILE_SETTINGS_TITLE", language) || "My Settings"} //its a hard code data
          description={LanguageTranslation("PROFILE_SETTINGS_SUB_TITLE", language) || "See notifications, languages, or log out"}
          onPress={handleSettingNavigation}
        />
      </View>
    </View>
  );
};
export default YouImpactDetailScreen;
