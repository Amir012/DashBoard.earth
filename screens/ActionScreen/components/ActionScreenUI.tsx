import Duration from "components/Duration";
import Colors from "constants/Colors";
import * as React from "react";
import {
  View,
  TouchableOpacity,
  Text,
  Image,
  ScrollView,
  Linking,
} from "react-native";
import { default as ProgressImage } from "react-native-image-progress";
import Time from "assets/svg/clockTransparent.svg";
import Typography from "constants/Typography";
import { Checkbox } from "react-native-paper";
import TitleText from "components/TitleText";
import { mdStyles, styles } from "../styles";
import WhoCompleted from "./WhoCompleted";
import WebView from "react-native-webview";
import AudioAction from "./Audio";
import { LanguageTranslation } from "utils/LanguageData";
import RegularText from "components/RegularText";
import { IsCalenderEnabled } from "./CalendarStep";
import Markdown from "react-native-markdown-display";
import numToWords from "utils/numToWords";
import Step from "./Step";
import Button from "components/Button";
import LoadingButton from "components/LoadinButton";
import OpenSettingModal from "components/OpenSettingModal";
import { useRecoilState } from "recoil";
import { LanguageData } from "services/state";
import { useNavigation } from "@react-navigation/native";
import { ActivityIndicator } from "react-native-paper";

const ActionScreenUI = ({
  buttonDisabled,
  data,
  completors,
  steps,
  calendarData,
  enableActionItems,
  handlePressAddToCalender,
  isMultiStepAction,
  stepsCount,
  handlePressStep,
  completedSteps,
  handleCheckBoxPress,
  loader,
  settingModal,
  setSettingModal,
  handlePressComplete,
  isCompletedAllRequiredSteps,
  handleSubmit,
  notificationStep,
}: any) => {
  const language = useRecoilState(LanguageData);
  const navigation = useNavigation();
  const buttonEnabled = (isMultiSteps: any) => {
    if(enableActionItems){
      return true
    }
    return isMultiSteps ? buttonDisabled : false;
  };

  const EnableCalender = () => {
    return IsCalenderEnabled(calendarData);
  };

  const handleOwnerLink = React.useCallback(() => {
    if (data) {
      navigation.navigate("WebView", {
        uri: data?.action?.url,
      });
    }
  }, [data]);

  const handleCheckBoxStatus = (resultvalue: any, notification: any) => {
    let statusIs = "unchecked";
    if (resultvalue === false) {
      if (completedSteps.indexOf(notification.id) > -1) {
        statusIs = "checked";
      }
    } else if (resultvalue.complete) {
      statusIs = "checked";
    }
    return statusIs;
  };

  const getIsActive = (result: any, step: any) => {
    if (enableActionItems) {
      return true;
    }
    return result.complete === false
      ? completedSteps.indexOf(step.id) > -1
      : result.complete;
  };

  //   let markdownData = `# This is a h1
  //   ## this is a h2
  //   ### this is a h3
  //   its just the simplee text for checking the ui compatibality for the text field

  //   > Blockquotes can also be nested...
  //   >> ...by using additional greater-than signs right next to each other...

  //   **Its a bold text field**

  //   *Its an Italic text field*

  //   + Create a list by starting a line with
  //   + Sub-lists are made by indenting 2 spaces:
  //     - Marker character change forces new list start:
  //       * Ac tristique libero volutpat at
  //       + Facilisis in pretium nisl aliquet. This is a very long list item that will surely wrap onto the next line.
  //       - Nulla volutpat aliquam velit
  //   + Very easy!

  //   1. Lorem ipsum dolor sit amet
  //   2. Consectetur adipiscing elit. This is a very long list item that will surely wrap onto the next line.
  //   3. Integer molestie lorem at massa

  //   Start numbering with offset:

  //   | Option | Description |
  //   | ------ | ----------- |
  //   | data   | path to data files to supply the data that will be passed into templates. |
  //   | engine | engine to be used for processing templates. Handlebars is the default. |
  //   | ext    | extension to be used for dest files. |

  //   [link text](https://www.google.com)
  // `;

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.screenWrapper}
    >
      <View style={styles.titleWrapper}>
        <TitleText style={[styles.title, Typography.HeadingMedium]}>
          {data?.action?.localeStrings?.title}
        </TitleText>
      </View>
      <View style={styles.top}>
        <WhoCompleted
          completors={completors}
          totalCount={data?.action?.userActions?.totalCount ?? undefined}
        />
        {data?.action?.timeRequired === null ||
        (data?.action?.timeRequired?.hours === 0 &&
          data?.action?.timeRequired?.minutes === 0) ? null : (
          <Duration
            textStyle={{
              color: Colors.lightGround400,
              fontSize: 10,
              fontFamily: "karla-bold",
              lineHeight: 16,
            }}
            icon={<Time />}
            duration={data?.action?.timeRequired ?? "undefined"}
          />
        )}
      </View>
      <ProgressImage
        renderIndicator={() => (
          <ActivityIndicator color={Colors.boldGreenGround} />
        )}
        style={styles.image}
        borderRadius={15}
        source={{ uri: data?.action?.photo?.url }}
      />
      {steps?.map((step) => {
        return (
          <View key={step?.id}>
            {step?.itemType?.name === "Video" && step?.url ? (
              <WebView
                style={styles.webView}
                mediaPlaybackRequiresUserAction={true}
                javaScriptEnabled
                domStorageEnabled
                source={{ uri: step?.url }}
              />
            ) : null}
            {step?.itemType?.name === "Audio" ? (
              <AudioAction
                image={data?.action?.photo?.url}
                audio={{
                  link: step?.url,
                  type: "audio/mpeg",
                }}
              />
            ) : null}
          </View>
        );
      })}
      <RegularText style={styles.source}>
        {LanguageTranslation("Source", language[0])}
        <TouchableOpacity onPress={handleOwnerLink}>
          <RegularText style={[styles.link, Typography.hyperLink]}>
            {data?.action?.owner?.organizationProfileByOrganizationId
              ?.localeStrings?.name ?? undefined}
          </RegularText>
        </TouchableOpacity>
      </RegularText>
      {EnableCalender() === true ? (
        <TouchableOpacity onPress={handlePressAddToCalender}>
          <View style={styles.buttons}>
            <Text style={styles.text}>
              {LanguageTranslation("CALENDAR_CTA", language[0])}
            </Text>
          </View>
        </TouchableOpacity>
      ) : null}
      <View
        style={{
          padding: 12,
        }}
      />
      <Markdown
        style={{
          body: { color: "black", fontSize: 15 },
          heading1: {
            color: Colors.mainlyGreen,
            fontFamily: "gilroy-bold",
            fontWeight: "bold",
          },
          heading2: {
            fontWeight: "bold",
            color: Colors.mainlyGreen,
            fontFamily: "gilroy-bold",
          },
          heading3: {
            color: Colors.mainlyBlue,
            fontFamily: "gilroy-bold",
            fontWeight: "bold",
          },
          blockquote: {
            padding: 10,
            backgroundColor: Colors.warmNaturalType,
            marginLeft: 0,
            borderRadius: 10,
            borderColor: Colors.newGroundGreen,
            borderWidth: 1,
          },
          link: { color: Colors.newGroundGreen },
        }}
      >
        {data?.action?.localeStrings?.description}
      </Markdown>
      <View
        style={{
          padding: 12,
        }}
      />
      {isMultiStepAction && (
        <View style={styles.multiStepWrapper}>
          {stepsCount > 0 ? (
            <TitleText style={[mdStyles.heading2, styles.multiStepCountText]}>
              {stepsCount > 1
                ? LanguageTranslation(
                    numToWords(stepsCount) + "_STEPS",
                    language[0]
                  )
                : LanguageTranslation(
                    numToWords(stepsCount) + "_STEP",
                    language[0]
                  )}
            </TitleText>
          ) : null}
          {steps?.map((step) => {
            const result = data?.userAction?.userActionItems?.nodes.find(
              (item) => {
                if (item.actionItemId == step.id) {
                  return item;
                }
              }
            );
            return (
              <View key={step?.id}>
                {step?.itemType?.name.trim() != "Add To Calendar" &&
                step?.itemType?.name?.trim() != "Video" &&
                step?.itemType?.name?.trim() != "audio" &&
                step?.itemType?.slug?.trim() != "update-object-avatar-image" &&
                step?.itemType?.slug?.trim() !=
                  "action-congratulation-impact" &&
                step?.itemType?.slug?.trim() != "notification-request" &&
                step?.itemType?.slug?.trim() !=
                  "action-congratulation-impact-you-screen" ? (
                  <Step
                    key={step?.id}
                    title={
                      step?.localeStrings?.callToAction || "No description"
                    }
                    timeRequired={step?.timeRequired}
                    onPressItem={() => handlePressStep(step)}
                    stepData={step?.itemType?.slug}
                    isActive={getIsActive(result, step)}
                  />
                ) : null}
              </View>
            );
          })}
        </View>
      )}

      {data?.action?.actionItems?.nodes.map((notification) => {
        if (notification?.itemType?.name === "notification request") {
          const result = data?.userAction?.userActionItems?.nodes.find(
            (item, i) => {
              if (item.actionItemId == notification.id) {
                return item;
              }
            }
          );
          return (
            <View style={styles.settingModal} key={notification.id}>
              <Checkbox.Android
                disabled={result.complete}
                onPress={() => handleCheckBoxPress(settingModal)}
                status={handleCheckBoxStatus(result, notification)}
                checkBoxColor={Colors.boldBlue}
              />
              <Text
                style={{
                  marginLeft: 10,
                  alignSelf: "center",
                  color: Colors.boldBlue,
                }}
              >
                {result?.actionItem?.localeStrings?.callToAction}
              </Text>
            </View>
          );
        }
      })}
      <OpenSettingModal
        Visibility={settingModal}
        onSubmit={() => {
          handleSubmit();
          setSettingModal(false);
          Linking.openSettings();
        }}
        notificationData={notificationStep}
        onPressBack={() => {
          setSettingModal(false);
        }}
      />
      {loader ? (
        <LoadingButton containerStyle={styles.button} />
      ) : (
        <Button
          style={styles.button}
          labelStyle={styles.buttonLabel}
          type="primary"
          label={data?.action?.localeStrings?.completedActionText || "OK"}
          onPress={handlePressComplete}
          disabled={buttonEnabled(isCompletedAllRequiredSteps)}
        />
      )}
    </ScrollView>
  );
};
export default ActionScreenUI;
