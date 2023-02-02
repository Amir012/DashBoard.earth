import React, { useEffect, useState } from "react";
import {
  ScrollView,
  Image,
  View,
  TouchableOpacity,
  Text,
  ImageBackground,
  TextInput,
  Platform,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  Keyboard,
} from "react-native";
import { default as ProgressImage } from "react-native-image-progress";
import { Ionicons } from "@expo/vector-icons";
import Typography from "constants/Typography";
import Approve from "assets/svg/approve.svg";
import ApproveShort from "assets/svg/shortApprove.svg";
import Reject from "assets/svg/reject.svg";
import CrossWhite from "assets/svg/CrossWhite.svg";
import RejectShort from "assets/svg/rejectShort.svg";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilState, useRecoilValue, useSetRecoilState } from "recoil";
import {
  LanguageData,
  localLeaderNotesArray,
  LoggedInUserId,
} from "services/state";
import { ActivityIndicator } from "react-native-paper";
import { styles } from "./styles";
import Colors from "constants/Colors";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import Button from "components/Button";
import { analytics } from "services/analytics";
import { useSegment } from "hooks/useSegment";
import {
  CREATE_USER_ACTION_ITEM_VERIFICATION,
  GET_NEED_TO_VERIFY_ACTIONS,
  REJECT_LOCALE_LEADER_ACTION,
} from "modules/Program";
import { useMutation, useQuery } from "@apollo/client";
import { CURRENT_USER_DATA } from "modules/Auth";
import Input from "components/Input";
import LoadingButton from "components/LoadinButton";
import Plant_Tree from "./components/Plant_Tree";

interface Props {
  navigation: any;
  route: any;
}

const LeaderActionScreen: React.FC<Props> = ({ navigation, route }) => {
  const [stepDataValue, setStepDataValue] = useState<any>({});
  const [loading, setLoading] = useState(false);
  const [userName, setUserName] = useState("");
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const [totalChar, setTotalChar] = useState(0);
  const [rejectionNotes, setNotes] = useState("");
  const { Segment } = useSegment();
  const setLocalLeaderNotesArray = useSetRecoilState<any>(
    localLeaderNotesArray
  );
  const getLocalLeaderNotesArray = useRecoilValue<any>(localLeaderNotesArray);
  const { stepData, allStepsData, actionRecord, groupId, trackId, actionData } =
    route?.params;
  const [allSteps, setAllStepsData] = useState(allStepsData);
  const [formDataEnabled, setFormDataEnabled] = useState(false);
  const [formData, setFormData] = useState<any>(null);

  const { data: userData } = useQuery(CURRENT_USER_DATA, {
    fetchPolicy: "network-only",
  });

  useEffect(() => {
    analyticsCall("action item verification started", stepData);
  }, [stepData]);

  const analyticsCall = (string: any, stepDataResult: any) => {
    analytics.track(string, {
      $action_title: stepDataResult?.action?.localeStrings?.title || "",
      $action_item_title:
        stepDataResult?.actionItem?.localeStrings?.callToAction || "",
      $track_name: actionData?.track?.localeStrings?.name || "",
    });
    Segment?.cio?.track(loggedInUserId, {
      name: string,
      data: {
        $action_title: stepDataResult?.action?.localeStrings?.title || "",
        $action_item_title:
          stepDataResult?.actionItem?.localeStrings?.callToAction || "",
        $track_name: actionData?.track?.localeStrings?.name || "",
      },
    });
  };

  useEffect(() => {
    if (stepDataValue) {
      let array:any = [];
      if (stepDataValue?.actionItem?.itemType?.slug === "form") {
        stepDataValue?.userForms?.nodes[0]?.form?.formQuestions?.nodes?.map(
          (item:any) =>
            stepDataValue?.userForms?.nodes[0]?.userAnswers?.nodes?.map(
              (value:any) => {
                if(value?.question?.id === item?.question?.id){
                  array.push(value);
                }
              }
            )
        );
        setFormData(array);
        setFormDataEnabled(true);
      } else {
        setFormDataEnabled(false);
      }
    }
  }, [stepDataValue]);

  useEffect(() => {
    if (userData) {
      setUserName(userData?.getCurrentUser?.displayName);
    }
  }, [userData]);

  const handleBackNavigation = () => {
    setTotalChar(0);
    setNotes("");
    navigation.navigate("ProgramLeaderActionScreen", {
      actionRecord,
      trackId,
      groupId,
    });
  };

  const handleRejectNavigation = () => {
    setTotalChar(0);
    setNotes("");
    setBtnView("");
  };

  const setNextItem = (itemValue: any, string: any, indexZero: any) => {
    setBtnView("");
    if (string === "next") {
      const stepIndex = allSteps?.findIndex(
        (item: any) => item?.id === itemValue?.id
      );
      let stepDataIs = allSteps?.find(
        (item: any) => item?.id === allSteps[stepIndex + 1]?.id
      );
      if (indexZero) {
        stepDataIs = allSteps?.find(
          (item: any) => item?.id === allSteps[0]?.id
        );
      }
      if (stepDataIs?.verified === stepDataIs?.rejected) {
        if (allSteps.length > stepIndex + 1) {
          setStepDataValue(stepDataIs);
        } else {
          setNextItem(allSteps[0], "next", true);
        }
      } else {
        const totalComplete = allSteps?.filter(
          (item: any) => item?.verified !== item?.rejected
        );
        if (totalComplete?.length === allSteps?.length) {
          handleBackNavigation();
        } else {
          setNextItem(stepDataIs, "next", false);
        }
      }
    } else {
      const stepDataIs = allSteps?.find(
        (item: any) => item?.id === itemValue?.id
      );
      setStepDataValue(stepDataIs);
    }
  };

  useEffect(() => {
    if (allStepsData) {
      setNextItem(stepData, "", false);
    }
  }, [allStepsData]);

  const language = useRecoilState(LanguageData);
  const [btnView, setBtnView] = useState("");
  const [approveLocaleAction] = useMutation(
    CREATE_USER_ACTION_ITEM_VERIFICATION
  );
  const [RejectLocaleAction] = useMutation(REJECT_LOCALE_LEADER_ACTION);

  const handleNavigation = async (status: string) => {
    setLoading(true);
    if (status === "Success") {
      await approveLocaleAction({
        variables: {
          userActionItemId: stepDataValue?.id,
          verified: true,
          reject: false,
        },
        refetchQueries: [GET_NEED_TO_VERIFY_ACTIONS],
      });
      analyticsCall("action item verification approved", stepDataValue);
      let dataIs = allSteps;
      let updateAllsteps = allSteps?.findIndex(
        (item: any) => item?.id === stepDataValue?.id
      );
      dataIs[updateAllsteps] = {
        ...stepDataValue,
        verified: true,
        rejected: false,
      };
      setAllStepsData([...dataIs]);
      setLoading(false);
      setBtnView("Approve");
    } else {
      await RejectLocaleAction({
        variables: {
          userActionItemId: stepDataValue?.id,
          verified: false,
          reject: true,
          notes: rejectionNotes,
        },
        refetchQueries: [GET_NEED_TO_VERIFY_ACTIONS],
      });
      let emptyArray: any = [];
      getLocalLeaderNotesArray?.map((item: any) => emptyArray.push(item));
      emptyArray.push(rejectionNotes);
      setLocalLeaderNotesArray(emptyArray);
      analyticsCall("action item verification rejected", stepDataValue);
      let dataIs = allSteps;
      let updateAllsteps = allSteps?.findIndex(
        (item: any) => item?.id === stepDataValue?.id
      );
      dataIs[updateAllsteps] = {
        ...stepDataValue,
        verified: false,
        rejected: true,
      };
      setAllStepsData([...dataIs]);
      setLoading(false);
      setNextItem(stepDataValue, "next", false);
      setTotalChar(0);
      setNotes("");
    }
  };

  return (
    <View style={styles.leaderContainer}>
      <View
        style={{
          height: 40,
          backgroundColor: Colors.newGroundGreen,
          width: "100%",
        }}
      />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <View
          style={{
            flex: 1,
            justifyContent: "space-between",
          }}
        >
          <ScrollView
            style={{ flexGrow: 1, marginTop: 7 }}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            bounces={false}
          >
            <Text style={[styles.leaderTitle, { textTransform: "uppercase" }]}>
              {stepDataValue?.actionItem?.localeStrings?.callToAction}
            </Text>
            {stepDataValue?.actionItem?.localeStrings?.notificationText && (
              <Text style={styles.leaderSubTitle}>
                {stepDataValue?.actionItem?.localeStrings?.notificationText}
              </Text>
            )}
            {formDataEnabled ? (
              <>
                {formData?.map(
                  (item: any) => {
                    return (
                      <View key={item?.id}>
                        <Input
                          label={item?.question?.localeStrings?.label}
                          inputStyle={styles.input}
                          value={item?.text}
                          editable={false}
                        />
                      </View>
                    );
                  }
                )}
              </>
            ) : (
              <View>
                {stepDataValue?.actionItem?.itemType?.slug ===
                "object-creation" ? (
                  <Plant_Tree stepDataValue={stepDataValue} />
                ) : (
                  <ProgressImage
                    renderIndicator={() => (
                      <ActivityIndicator color={Colors.boldGreenGround} />
                    )}
                    resizeMode={"stretch"}
                    style={styles.leaderImg}
                    source={{ uri: stepDataValue?.image?.url }}
                    borderRadius={15}
                  />
                )}
              </View>
            )}
          </ScrollView>

          <View>
            {btnView === "Approve" ? (
              <View style={styles.leaderApproveView}>
                <View style={styles.leaderApproveRowView}>
                  <ApproveShort />
                  <Text style={styles.leaderApproveHeading}>
                    {`Item has been approved by \n${userName}`}
                  </Text>
                </View>
                <Button
                  onPress={() => setNextItem(stepDataValue, "next", false)}
                  label="Next Item"
                  style={styles.leaderApproveBtn}
                />
                <TouchableOpacity
                  style={{ alignSelf: "center", flexDirection: "row" }}
                  onPress={() => handleBackNavigation()}
                >
                  <MaterialCommunityIcons
                    style={{ marginTop: 15 }}
                    name="chevron-left"
                    size={24}
                    color={Colors.black}
                  />
                  <Text style={styles.leaderApproveReturnBtn}>
                    {LanguageTranslation("LOCAL_LEADER_RETURN", language[0])}
                  </Text>
                </TouchableOpacity>
              </View>
            ) : btnView === "Reject" ? (
              <TouchableWithoutFeedback
                onPress={Keyboard.dismiss}
                accessible={false}
              >
                <View style={styles.leaderRejectView}>
                  <ImageBackground
                    source={require("../../assets/images/RejectBackground.png")}
                    style={styles.leaderRejectImage}
                    borderTopLeftRadius={15}
                    borderTopRightRadius={15}
                  >
                    <View style={styles.leaderRejectRowView}>
                      <Text
                        style={[
                          styles.leaderRejectText,
                          { marginHorizontal: 25 },
                        ]}
                        numberOfLines={2}
                      >
                        {LanguageTranslation(
                          "LOCAL_LEADER_MESSAGE",
                          language[0]
                        )}
                      </Text>
                      <TouchableOpacity
                        onPress={() => handleRejectNavigation()}
                      >
                        <CrossWhite />
                      </TouchableOpacity>
                    </View>
                  </ImageBackground>
                  <View
                    style={{
                      marginTop: 20,
                      marginHorizontal: 26,
                      borderRadius: 5,
                      borderWidth: 1,
                    }}
                  >
                    <TextInput
                      maxLength={140}
                      style={styles.leaderRejectInputView}
                      placeholder={LanguageTranslation(
                        "LOCAL_LEADER_EXPLAIN",
                        language[0]
                      )}
                      placeholderTextColor={Colors.iconGray}
                      value={rejectionNotes}
                      keyboardType={"default"}
                      onChangeText={(text) => {
                        setTotalChar(text?.length);
                        setNotes(text);
                      }}
                      underlineColorAndroid="transparent"
                      multiline={true}
                      numberOfLines={3}
                    />
                    <Text
                      style={{
                        paddingHorizontal: 10,
                        paddingBottom: 10,
                        color: Colors.iconGray,
                        textAlign: "right",
                      }}
                    >
                      {totalChar}/140
                    </Text>
                  </View>
                  {loading ? (
                    <LoadingButton containerStyle={styles.leaderRejectBtn} />
                  ) : (
                    <Button
                      onPress={() => handleNavigation("Reject")}
                      label={LanguageTranslation(
                        "LOCAL_LEADER_SAVE_GO",
                        language[0]
                      )}
                      style={styles.leaderRejectBtn}
                      disabled={!rejectionNotes}
                    />
                  )}
                  <TouchableOpacity
                    style={{
                      alignSelf: "center",
                      flexDirection: "row",
                      marginBottom: 24,
                      marginTop: 20,
                    }}
                    onPress={() => handleBackNavigation()}
                  >
                    <MaterialCommunityIcons
                      style={{ marginTop: -2 }}
                      name="chevron-left"
                      size={24}
                      color={Colors.black}
                    />
                    <Text style={styles.leaderRejectReturnBtn}>
                      {LanguageTranslation("LOCAL_LEADER_RETURN", language[0])}
                    </Text>
                  </TouchableOpacity>
                </View>
              </TouchableWithoutFeedback>
            ) : (
              <>
                {loading ? (
                  <ActivityIndicator
                    style={styles.leaderLoadingState}
                    color={Colors.boldGreenGround}
                  />
                ) : (
                  <View style={styles.leaderButtonViewOne}>
                    <View
                      style={{
                        width: "50%",
                        alignSelf: "center",
                      }}
                    >
                      <TouchableOpacity
                        style={{ alignSelf: "flex-start" }}
                        onPress={() => setBtnView("Reject")}
                      >
                        <View style={{ alignSelf: "center" }}>
                          <Reject />
                        </View>
                        <Text
                          style={[styles.leaderBtnText, Typography.BodyText]}
                        >
                          {LanguageTranslation("REJECT", language[0])}
                        </Text>
                      </TouchableOpacity>
                    </View>
                    <View
                      style={{
                        width: "50%",
                        alignSelf: "center",
                      }}
                    >
                      <TouchableOpacity
                        style={{ alignSelf: "flex-end" }}
                        onPress={() => handleNavigation("Success")}
                      >
                        <View style={{ alignSelf: "center" }}>
                          <Approve />
                        </View>
                        <Text
                          style={[styles.leaderBtnText, Typography.BodyText]}
                        >
                          {LanguageTranslation("APPROVE", language[0])}
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                )}
              </>
            )}
          </View>
        </View>
      </KeyboardAvoidingView>
      <Image
        source={require("../../assets/images/leaderHeader.png")}
        style={styles.leaderbackImg}
      />
      <View style={styles.leaderActionRowViewOne}>
        <TouchableOpacity
          style={{ alignSelf: "flex-start" }}
          onPress={() => handleBackNavigation()}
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
    </View>
  );
};
export default LeaderActionScreen;
