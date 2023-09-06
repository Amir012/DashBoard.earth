import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  Image,
  Platform,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  ScrollViewBase,
} from "react-native";
import { styles } from "./styles";
import { useRecoilState, useRecoilValue, useSetRecoilState } from "recoil";
import { LanguageData, LoggedInUserId, UserInfo, afterAuthDataState } from "services/state";
import { LanguageTranslation } from "utils/LanguageData";
import NoProgramCard from "./components/NoProgramCard";
import VersionTwoCard from "./components/versionTwoCard";
import { useLazyQuery, useQuery } from "@apollo/client";
import { CURRENT_USER_DATA } from "modules/Auth";
import { default as ProgressImage } from "react-native-image-progress";
import {
  GET_ALL_USER_IMPACTS,
  GET_USER_ACTIONS_TOTAL_COUNT,
} from "modules/Objects";
import { ActivityIndicator } from "react-native-paper";
import Colors from "constants/Colors";
import Setting from "assets/svg/setting.svg";
import TitleText from "components/TitleText";
import YouImpactDetailScreen from "./components/youImpactDetailScreen";
import { useFocusEffect, useScrollToTop } from "@react-navigation/native";
import { useSegment } from "hooks/useSegment";
import { analytics } from "services/analytics";
import CustomYouButton from "./components/CustomYouButton";
import BackArrow from "assets/svg/back-dark.svg";
import AsyncStorage from "@react-native-async-storage/async-storage";
interface Props {
  navigation: any;
}

const YouScreen: React.FC<Props> = ({ navigation }) => {
  const setUserInfo = useSetRecoilState(UserInfo);
  const language = useRecoilState(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const [firstLetter, setFirstLetter] = useState();
  const { Segment } = useSegment();
  const [secondLetter, setSecondLetter] = useState();
  const [filteredImpactdata, setFilteredImpactdata] = useState();
  const [filteredImpactdata1_1, setFilteredImpactdata1_1] = useState();
  const [filteredImpactdata1_2, setFilteredImpactdata1_2] = useState();
  const [filteredImpactdata1_3, setFilteredImpactdata1_3] = useState();
  const [UserImpacts, setUserImpacts] = useState();
  const setAuthData = useSetRecoilState(afterAuthDataState);
  const authData=useRecoilValue(afterAuthDataState)
  const handleSettingNavigation = () => {
    navigation.navigate("UserSettingScreen");
  };

  const { data, refetch: refetchCurrentUser } = useQuery(CURRENT_USER_DATA, {
    fetchPolicy: "network-only",
  });

  useEffect(()=>{
  },[refetchCurrentUser])
  
  const [GetUserImpact] = useLazyQuery(GET_ALL_USER_IMPACTS, {
    fetchPolicy: "network-only",
    onCompleted(data) {
      setUserImpacts(data);
    },
  });
  const [
    ActionTotalCount,
    { data: TotalCountData, loading: TotalCountLoading },
  ] = useLazyQuery(GET_USER_ACTIONS_TOTAL_COUNT, {
    fetchPolicy: "network-only",
  });
  useEffect(() => {
    saveData();
  }, [TotalCountData]);

  const saveData = async () => {
    if (!TotalCountLoading && TotalCountData?.user?.userCharacteristic?.id) {
      try {
        await AsyncStorage.setItem(
          'climateId',
          JSON.stringify(TotalCountData?.user?.userCharacteristic?.id)
        );
      } catch (error) {
        console.error('Error saving data to AsyncStorage:', error);
      }
    }
  };
  useFocusEffect(
    React.useCallback(() => {
      setAuthData(null);
    },[authData])
  );
  const getImpactSeparatelist = (Tag1_1: any, tagStr: any) => {
    let impactValue1_1: any = [];
    let lastDashIndex = 1;
    Tag1_1?.map((value: any) => {
      lastDashIndex = 1;
      for (let i = 11; i < value?.length; i++) {
        if (value[i] === "-" && lastDashIndex === 1) {
          lastDashIndex = i;
        }
      }
      const tagValue = value.substring(11, lastDashIndex);
      UserImpacts?.userTracks?.nodes?.map((item: any) => {
        item?.track?.trackActions?.nodes?.map((trackActions: any) => {
          if (trackActions?.action?.actionImpacts?.nodes?.length > 0) {
            trackActions?.action?.actionImpacts?.nodes?.map(({ impact }) =>
              impact?.dataTags?.map((tag) => {
                if (tag === `you-impact-${tagValue}-${tagStr}`) {
                  impactValue1_1.push({
                    impact,
                    id: trackActions?.action?.id,
                    actionTitle: trackActions?.action?.localeStrings?.title,
                    totalCount: trackActions?.action?.userActions?.totalCount,
                  });
                }
              })
            );
          }
        });
      });
    });
    return impactValue1_1;
  };

  useEffect(() => {
    if (UserImpacts?.userTracks?.nodes?.length > 0) {
      let displayData: any = [];
      let actionAdded = false;
      let lastDashIndex = 1;
      UserImpacts?.userTracks?.nodes?.map((item: any) => {
        item?.track?.trackActions?.nodes?.map((trackActions: any) => {
          if (trackActions?.action?.actionImpacts?.nodes?.length > 0) {
            actionAdded = false;
            trackActions?.action?.actionImpacts?.nodes?.map(({ impact }) =>
              impact?.dataTags?.map((tag: any) => {
                lastDashIndex = 1;
                for (let i = 11; i < tag?.length; i++) {
                  if (tag[i] === "-" && lastDashIndex === 1) {
                    lastDashIndex = i;
                  }
                }
                const tagValue = tag.substring(11, lastDashIndex);
                if (
                  tag === `you-impact-${tagValue}-1` &&
                  actionAdded === false
                ) {
                  actionAdded = true;
                  displayData.push(trackActions?.action);
                }
              })
            );
          }
        });
      });
      const TagValue1_1 = {};
      displayData?.forEach((x: any) => {
        actionAdded = false;
        x?.actionImpacts?.nodes?.map(({ impact }) => {
          impact?.dataTags?.map((tag: any) => {
            lastDashIndex = 1;
            for (let i = 11; i < tag?.length; i++) {
              if (tag[i] === "-" && lastDashIndex === 1) {
                lastDashIndex = i;
              }
            }
            const tagValue = tag.substring(11, lastDashIndex);
            if (tag === `you-impact-${tagValue}-1` && actionAdded === false) {
              let tagIs = `you-impact-${tagValue}-1`;
              actionAdded = true;
              TagValue1_1[tagIs] = (TagValue1_1[tagIs] || 0) + 1;
            }
          });
        });
      });
      const Tag1_1 = Object.keys(TagValue1_1);
      Tag1_1?.sort();

      let finalImpactArray: any = [];
      let unitValue = 0;
      let finalValue = 0;
      Tag1_1?.map((value) => {
        unitValue = 0;
        finalValue = 0;
        displayData?.map((item: any) => {
          item?.actionImpacts?.nodes?.map(({ impact }) => {
            impact?.dataTags?.map((tag: any) => {
              if (value === tag) {
                unitValue =
                  item?.userActions?.totalCount *
                  parseInt(impact?.impactUnitValue);
                finalValue = finalValue + unitValue;
              }
            });
          });
          let existData = finalImpactArray?.find((dataValue: any) =>
            dataValue?.actionImpacts?.nodes?.find((existTag: any) =>
              existTag?.impact?.dataTags?.find(
                (tagValue: any) => value === tagValue
              )
            )
          );
          let existIndex = finalImpactArray?.findIndex((dataValue: any) =>
            dataValue?.actionImpacts?.nodes?.find((existTag: any) =>
              existTag?.impact?.dataTags?.find(
                (tagValue: any) => value === tagValue
              )
            )
          );
          if (!existData && finalValue > 0) {
            finalImpactArray.push({
              ...item,
              tag: value,
              show: false,
              countedUnitValue: finalValue,
            });
          } else {
            if (existIndex >= 0) {
              if (finalValue > finalImpactArray[existIndex].countedUnitValue) {
                finalImpactArray[existIndex].countedUnitValue = finalValue;
              }
            }
          }
        });
      });
      setFilteredImpactdata1_1(getImpactSeparatelist(Tag1_1, "1"));
      setFilteredImpactdata1_2(getImpactSeparatelist(Tag1_1, "2"));
      setFilteredImpactdata1_3(getImpactSeparatelist(Tag1_1, "3"));
      setFilteredImpactdata(finalImpactArray);
    }
  }, [UserImpacts]);

  useFocusEffect(
    React.useCallback(() => {
      GetUserImpact({
        variables: {
          userId: loggedInUserId,
        },
      });
      ActionTotalCount({
        variables: {
          first: 100,
          offset: 0,
          userId: loggedInUserId,
        },
      });
      if (data) {
        setUserInfo(data);
      }
    }, [data])
  );

  useEffect(() => {
    if (data?.getCurrentUser?.displayName) {
      const array = data?.getCurrentUser?.displayName?.split(" ");
      setFirstLetter(array[0]?.charAt(0)?.toUpperCase());
      setSecondLetter(array[1]?.charAt(0)?.toUpperCase());
    }
  }, [data]);

  const handleProfilePicture = () => {
    navigation.navigate("userAvatarScreen", {
      data,
      loggedInUserId,
    });
  };
  useEffect(() => {
    if (filteredImpactdata) {
      analytics.track("you_page_viewed", {
        num_impact_cards: filteredImpactdata?.length,
      });
      Segment?.cio?.track(loggedInUserId, {
        name: "you_page_viewed",
        data: {
          num_impact_cards: filteredImpactdata?.length,
        },
      });
    }
  }, [filteredImpactdata]);

  const handlePressSavedAction = () => {
    navigation.navigate("YouSavedScreen");
    analytics.track("saved_actions_viewed");
    Segment?.cio?.track(loggedInUserId, { name: "saved_actions_viewed" });
  };

  const handlePressCompleteAction = () => {
    navigation.navigate("YourActionScreen");
    analytics.track("completed_actions_viewed");
    Segment?.cio?.track(loggedInUserId, { name: "completed_actions_viewed" });
  };
  const handlePressMyPath = () => {
    navigation.navigate("PathDiscoverScreen");
    analytics.track("my_paths_clicked");
    Segment?.cio?.track(loggedInUserId, {
      name: "my_paths_clicked",
    });
  };

  const scrollRef = useRef();
  useScrollToTop(scrollRef);

  return (
    <SafeAreaView style={styles.youScreenMain}>
      <ScrollView
        ref={scrollRef}
        contentContainerStyle={{ flexGrow: 1 }}
        bounces={true}
        showsVerticalScrollIndicator={false}
      >
        <View
          style={{
            justifyContent: "space-between",
            alignItems: "center",
            flexDirection: "row",
            marginHorizontal: 26,
          }}
        >
          <TouchableOpacity
            onPress={() => {
              setAuthData(null);
              navigation.navigate("Home");
            }}
            style={styles.backButton}
          >
            <BackArrow />
          </TouchableOpacity>

          <TouchableOpacity
            style={{ marginTop: Platform.OS === "ios" ? 10 : 30 }}
            onPress={handleSettingNavigation}
          >
            <Setting />
          </TouchableOpacity>
        </View>

        <Text style={styles.youScreenUserName}>
          {data?.getCurrentUser?.displayName
            ? `${LanguageTranslation("HEY", language[0])} ${
                data?.getCurrentUser?.displayName
              }`
            : null}
        </Text>

        <Image
          style={styles.youScreenBackImg}
          source={require("../../assets/images/YouBackground.png")}
        />
        <TouchableOpacity
          style={{ alignSelf: "center", width: 90, height: 90 }}
          onPress={handleProfilePicture}
        >
          {data?.getCurrentUser?.profilePicture?.url ? (
            <ProgressImage
              renderIndicator={() => (
                <ActivityIndicator color={Colors.boldGreenGround} />
              )}
              resizeMode="cover"
              style={styles.youScreenUserProfile}
              borderRadius={100}
              source={{ uri: data?.getCurrentUser?.profilePicture?.url }}
            />
          ) : (
            <View style={styles.youScreenNameView}>
              <TitleText style={styles.nameTitle}>
                {firstLetter || secondLetter
                  ? `${firstLetter}${secondLetter}`
                  : null}
              </TitleText>
            </View>
          )}
          <Image
            style={styles.plusButton}
            source={require("../../assets/images/plusButton.png")}
          />
        </TouchableOpacity>
        <View style={{ marginTop: 26 }}>
          {TotalCountLoading ? (
            <ActivityIndicator color={Colors.boldGreenGround} />
          ) : (
            <>
              {TotalCountData?.userTracks?.totalCount === 0 &&
              TotalCountData?.user?.userSavedActions?.totalCount === 0 ? (
                <NoProgramCard />
              ) : TotalCountData?.userTracks?.totalCount > 0 ||
                TotalCountData?.user?.userSavedActions?.totalCount > 0 ? (
                <YouImpactDetailScreen
                  currentUserData={data}
                  impactData={filteredImpactdata}
                  impactData1_1={filteredImpactdata1_1}
                  impactData1_2={filteredImpactdata1_2}
                  impactData1_3={filteredImpactdata1_3}
                  navigation={navigation}
                  totalSavedAction={
                    TotalCountData?.user?.userSavedActions?.totalCount
                  }
                  handlePressMyPath={() => handlePressMyPath()}
                  onPressSavedAction={() => handlePressSavedAction()}
                  onPressAction={() => handlePressCompleteAction()}
                />
              ) : (
                <>
                  <CustomYouButton
                    containerStyle={{
                      marginTop: 39,
                      backgroundColor: Colors.secondrySkyGround,
                    }}
                    source={require("../../assets/images/Bookmark.png")}
                    title={"My Paths"}
                    description={"See all the the paths you’ve joined "}
                    onPress={() => {
                      handlePressMyPath();
                    }}
                  />
                  <VersionTwoCard
                    onPressSavedAction={() => handlePressSavedAction()}
                    onPressAction={() => handlePressCompleteAction()}
                  />
                </>
              )}
            </>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
export default YouScreen;
