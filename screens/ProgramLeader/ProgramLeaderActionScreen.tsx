import React, { useEffect, useState } from "react";
import { ScrollView, Image, View, Text, TouchableOpacity } from "react-native";
import { default as ProgressImage } from "react-native-image-progress";
import { useFocusEffect } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import Colors from "constants/Colors";
import Screen from "components/Screen";
import { analytics } from "services/analytics";
import { useSegment } from "hooks/useSegment";
import { ActivityIndicator } from "react-native-paper";
import { mdStyles, styles } from "./styles";
import Button from "components/Button";
import Constants from "expo-constants";
import RegularText from "components/RegularText";
import Typography from "constants/Typography";
import TitleText from "components/TitleText";
import Step from "screens/ActionScreen/components/Step";
import LoadingButton from "components/LoadinButton";
import { useMutation, useQuery } from "@apollo/client";
import {
  CREATE_USER_ACTION_VERIFICATION,
  GET_NEED_TO_VERIFY_ACTIONS,
  GET_PROGRAM_TRACKS,
} from "modules/Program";
import { useRecoilState, useRecoilValue, useSetRecoilState } from "recoil";
import {
  LocaleLeaderGroupName,
  localLeaderNotesArray,
  LoggedInUserId,
  LanguageData,
} from "services/state";
import { GET_USER_NAME } from "modules/Actions";
import Markdown from "react-native-markdown-display";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ACCESS_TOKEN } from "services/storage";
import { CURRENT_USER_DATA } from "modules/Auth";
interface Props {
  route: any;
  navigation: any;
}
const ProgramLeaderActionScreen: React.FC<Props> = ({ navigation, route }) => {
  const [loading, setLoading] = useState(false);
  const [rejectedKey, IsRejectedKey] = useState(false);
  const [disableBackClick, setDisableBackClick] = React.useState(false);
  const { actionRecord, groupId, trackId, groupName } = route?.params;
  const [actionData, setActionData] = useState<any>();
  const [deepLink, setDeepLink] = useState<any>(null);
  const { Segment } = useSegment();
  const getLocaleLeaderGroupName = useRecoilValue(LocaleLeaderGroupName);
  const [approveUserAction] = useMutation(CREATE_USER_ACTION_VERIFICATION);
  const language = useRecoilValue(LanguageData);

  const getUserID = useRecoilValue(LoggedInUserId);
  const getLocalLeaderNotesArray = useRecoilValue<any>(localLeaderNotesArray);
  const setLocalLeaderNotesArray = useSetRecoilState<any>(
    localLeaderNotesArray
  );
  const [currentToken, setTocken] = useState<any>();
  const [Notes, setNotes] = useState<any>();
  const { data: verifyData, loading: verifyLoading } = useQuery(
    GET_NEED_TO_VERIFY_ACTIONS,
    {
      variables: { groupId, trackId },
      fetchPolicy: "network-only",
    }
  );
  const { data: UserInfo } = useQuery(GET_USER_NAME, {
    variables: { userId: getUserID },
    fetchPolicy: "network-only",
  });
  const { data: userData } = useQuery(CURRENT_USER_DATA, {
    fetchPolicy: "network-only",
  });

  useFocusEffect(
    React.useCallback(() => {
      if (actionData) {
        IsRejectedKey(
          actionData?.userActionItems?.nodes?.find(
            (item: any) => item?.rejected
          )
        );
      }
    }, [actionData])
  );

  const handleAnalyticsCall = () => {
    analytics.track("action verification rejected", {
      action_title: actionData?.action?.localeStrings?.title || "",
      track_name: actionData?.track?.localeStrings?.name || "",
    });
    Segment?.cio?.track(getUserID, {
      name: "action verification rejected",
      data: {
        action_title: actionData?.action?.localeStrings?.title || "",
        track_name: actionData?.track?.localeStrings?.name || "",
      },
    });
  };

  useEffect(() => {
    if (!verifyLoading && verifyData && actionRecord?.userActionId) {
      let verfiy: any = [];
      verifyData?.group?.usersByGroupMemberEntityIdAndActorId?.nodes?.map(
        (item: any) => {
          item?.userActions?.nodes?.map((value: any) => {
            value?.userActionItems?.nodes?.map((actionValue: any) => {
              if (actionValue?.actionItem?.selfVerifiable === false) {
                verfiy.push({
                  trackName: value?.track?.name,
                  object: value?.object,
                  userActionId: value?.id,
                  ...value,
                });
              }
            });
          });
        }
      );
      let actionDataIs = verfiy?.find(
        (item: any) => item?.userActionId === actionRecord?.userActionId
      );
      if (actionDataIs) {
        let notesAre: any = [];
        let sortedActionItems = actionDataIs?.userActionItems?.nodes?.sort(function(a:any, b:any) { 
          return a?.actionItem?.itemOrder - b?.actionItem?.itemOrder;
        });
        actionDataIs.userActionItems.nodes = sortedActionItems;
        setActionData(actionDataIs);
        let actionItemOrder = actionDataIs?.action?.userActions?.nodes[0]?.userActionItemVerifications?.nodes;
        actionItemOrder?.sort(function(a:any, b:any) { 
          return a?.actionItem?.itemOrder - b?.actionItem?.itemOrder;
        });
        actionItemOrder?.map(
          (item: any) => {
            if (item?.notes !== null) {
              notesAre.push(item?.notes);
            }
          }
        );
        setNotes(notesAre);
        IsRejectedKey(
          actionDataIs?.userActionItems?.nodes?.find(
            (item: any) => item?.rejected
          )
        );
      }
    }
  }, [verifyData, verifyLoading]);

  const handleActionVerificationAnalytics = (response: any) => {
    analytics.track("action_verification", {
      track_name: actionData?.track?.localeStrings?.name || "",
      group_name: getLocaleLeaderGroupName || "",
      action_title: actionData?.action?.localeStrings?.title,
      action_name: actionData?.action?.name,
      object_track_name: actionData?.object?.track?.name || "",
      user_action_id: actionData?.id,
      user_action_verification_id:
        response?.data?.createUserActionVerification?.userActionVerification
          ?.id,
      verification_status: rejectedKey ? false : true,
      verifier_user_name: UserInfo?.user?.displayName || "",
      submitting_resident_email:
        actionData?.user?.emailsByOwnerId?.nodes[0]?.email || "",
      submitting_resident_id: actionData?.user?.id || "",
      user_name: actionData?.user?.displayName,
      local_leader_display_name:
        UserInfo?.user?.userProfile?.localLeaderInfo || "",
      rejection_reasons: Notes || [],
    });
    Segment?.cio?.track(getUserID, {
      name: "action_verification",
      data: {
        track_name: actionData?.track?.localeStrings?.name || "",
        group_name: getLocaleLeaderGroupName || "",
        action_title: actionData?.action?.localeStrings?.title,
        action_name: actionData?.action?.name,
        object_track_name: actionData?.object?.track?.name || "",
        user_action_id: actionData?.id,
        user_action_verification_id:
          response?.data?.createUserActionVerification?.userActionVerification
            ?.id,
        verification_status: rejectedKey ? false : true,
        verifier_user_name: UserInfo?.user?.displayName || "",
        submitting_resident_email:
          actionData?.user?.emailsByOwnerId?.nodes[0]?.email || "",
        submitting_resident_id: actionData?.user?.id || "",
        user_name: actionData?.user?.displayName,
        local_leader_display_name:
          UserInfo?.user?.userProfile?.localLeaderInfo || "",
        rejection_reasons: Notes || [],
      },
    });
    setLocalLeaderNotesArray([]);
  };

  const handlePressComplete = async () => {
    setLoading(true);
    await approveUserAction({
      fetchPolicy: "network-only",
      variables: {
        userActionId: actionData?.id,
        verified: rejectedKey ? false : true,
        reject: rejectedKey ? true : false,
      },
      refetchQueries: [GET_NEED_TO_VERIFY_ACTIONS, GET_PROGRAM_TRACKS],
    }).then((response) => {
      handleActionVerificationAnalytics(response);
      navigation.pop();
      setLoading(false);
    });
    if (rejectedKey) {
      handleAnalyticsCall();
      SEND_EMAIL();
    }
  };

  const handlePressStep = (step: any) => {
    navigation.navigate("LeaderActionScreen", {
      actionRecord,
      groupId,
      trackId,
      allStepsData: getSelfVerifyFalse(),
      stepData: step,
      actionData: actionData,
    });
  };

  const getSelfVerifyFalse = () => {
    let emptyArray = actionData?.userActionItems?.nodes?.filter(
      (item: any) => item?.actionItem?.selfVerifiable === false
    );
    return emptyArray;
  };

  useEffect(() => {
    (async () => {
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
            $og_title:actionData?.action?.localeStrings?.title,
            $og_description: actionData?.action?.localeStrings?.description,
            $og_image_url: actionData?.action?.photo?.url,
            $og_actionId: actionData?.action?.id,
            actionId: actionData?.action?.id,
            custom_integer: actionData?.action?.id,
            random: actionData?.action?.id,
            trackId: trackId,
            custom_object: { random: actionData?.action?.id, actionId: actionData?.action?.id },
          },
        }),
      });
      const { url } = await Response.json();
      setDeepLink(url);
    })();
  }, []);

  const SEND_EMAIL = () => {
    var data = JSON.stringify({
      templateId: "rejected_user_action",
      lang: language?.languageDictionaries?.nodes[0]?.langCode,
      templateData: {
        resident: {
          firstName: actionData?.user?.displayName,
          lastName: "",
          email: actionData?.user?.emailsByOwnerId?.nodes[0]?.email,
        },
        leader: {
          firstName: userData?.getCurrentUser?.displayName,
          lastName: "",
          email: userData?.getCurrentUser?.emailsByOwnerId?.nodes[0]?.email,
        },
        action: {
          name: actionData?.action?.localeStrings?.title,
          deepLink: deepLink,
        },
        organization: {
          name: actionData?.action?.localeStrings?.discoveryDescription,
        },
        rejectionMsg: Notes,
      },
      emailData: {
        recipient: actionData?.user?.emailsByOwnerId?.nodes[0]?.email,
      },
    });

    var config = {
      method: "post",
      url: "https://6sxejkkml2.execute-api.us-east-1.amazonaws.com/staging/email",
      headers: {
        Authorization: "Bearer " + currentToken,
      },
      data: data,
    };
    axios(config)
      .then(function (response: any) {
        response.data;
      })
      .catch(function (error: any) {
        console.log("Send Email Api Error", JSON.stringify(error));
      });
  };

  useEffect(() => {
    (async () => {
      const token = await AsyncStorage.getItem(ACCESS_TOKEN);
      if (token) {
        setTocken(token);
      }
    })();
  });

  const buttonEnabled = () => {
    let emptyArray = actionData?.userActionItems?.nodes?.filter(
      (item: any) => item?.actionItem?.selfVerifiable === false
    );
    let totalCount = emptyArray?.filter(
      (item: any) => item?.verified !== item?.rejected
    );
    return totalCount?.length !== emptyArray?.length;
  };

  return (
    <Screen>
      {verifyLoading ? (
        <ActivityIndicator
          size={"small"}
          style={{ flex: 1 }}
          color={Colors.boldGreenGround}
        />
      ) : (
        <>
          <View
            style={{
              height: 40,
              backgroundColor: Colors.newGroundGreen,
              width: "100%",
            }}
          />
          <View style={{ flex: 1, marginTop: 40 }}>
            <ScrollView
              style={styles.screen}
              contentContainerStyle={styles.screenWrapper}
              showsVerticalScrollIndicator={false}
            >
              <Text style={styles.actionHeading}>action</Text>
              <Text style={styles.actionTitle}>
                {actionData?.action?.localeStrings?.title}
              </Text>
              <ProgressImage
                renderIndicator={() => (
                  <ActivityIndicator color={Colors.boldGreenGround} />
                )}
                style={styles.image}
                borderRadius={15}
                source={{ uri: actionData?.action?.photo?.url }}
              />
              <RegularText style={styles.source}>
                <TouchableOpacity>
                  <RegularText style={[styles.link, Typography.hyperLink]}>
                    {actionData?.action?.owner
                      ?.organizationProfileByOrganizationId?.localeStrings
                      ?.name ?? undefined}
                  </RegularText>
                </TouchableOpacity>
              </RegularText>
              <View
                style={{
                  padding: 12,
                }}
              />
              <Markdown style={mdStyles}>
                {actionData?.action?.localeStrings?.discoveryDescription ?? ""}
              </Markdown>
              <View
                style={{
                  padding: 12,
                }}
              />
              {actionData?.userActionItems?.nodes?.length > 0 ? (
                <View style={styles.multiStepWrapper}>
                  <TitleText
                    style={[mdStyles.heading2, styles.multiStepCountText]}
                  >
                    Items to Verify
                  </TitleText>
                  {actionData?.userActionItems?.nodes?.map((step: any) => {
                    if (!step?.actionItem?.selfVerifiable) {
                      return (
                        <View key={step?.id}>
                          <Step
                            rejected={step?.rejected}
                            key={step?.id}
                            title={
                              step?.actionItem?.localeStrings?.callToAction ||
                              "No description"
                            }
                            timeRequired={step?.actionItem?.timeRequired}
                            onPressItem={() => handlePressStep(step)}
                            isActive={
                              (step?.verified && !step?.rejected) ||
                              (!step?.verified && step?.rejected)
                            }
                          />
                        </View>
                      );
                    }
                  })}
                </View>
              ) : null}
              {loading ? (
                <LoadingButton
                  containerStyle={[
                    styles.button,
                    {
                      backgroundColor: rejectedKey
                        ? Colors.lightGreen
                        : Colors.lightGreen,
                    },
                  ]}
                />
              ) : (
                <Button
                  style={[
                    styles.button,
                    {
                      backgroundColor: rejectedKey
                        ? Colors.lightGreen
                        : Colors.lightGreen,
                    },
                  ]}
                  labelStyle={[
                    styles.buttonLabel,
                    {
                      color: rejectedKey ? Colors.black : Colors.black,
                    },
                  ]}
                  type="primary"
                  label={rejectedKey ? "reject action" : "approve action"}
                  onPress={() => handlePressComplete()}
                  disabled={buttonEnabled()}
                />
              )}
            </ScrollView>
          </View>
          <Image
            source={require("../../assets/images/leaderHeader.png")}
            style={styles.leaderbackImg}
          />
          <View style={styles.leaderActionRowViewOne}>
            <TouchableOpacity
              disabled={disableBackClick}
              style={{ alignSelf: "flex-start" }}
              onPress={() => {
                setDisableBackClick(true);
                navigation.pop();
              }}
            >
              <Ionicons
                name="chevron-back-outline"
                size={30}
                color={Colors.warmNaturalType}
              />
            </TouchableOpacity>
            <Text style={styles.leaderResidentText}>
              {actionData?.user?.displayName}
            </Text>
          </View>
        </>
      )}
    </Screen>
  );
};

export default ProgramLeaderActionScreen;
