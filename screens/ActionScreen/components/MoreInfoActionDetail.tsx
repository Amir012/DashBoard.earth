import React, { useCallback, useState } from "react";
import {
  ScrollView,
  View,
  Image,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import RegularText from "components/RegularText";
import Button from "components/Button";
import Colors from "constants/Colors";
import { RouteProp } from "@react-navigation/native";
import { ParamList } from "navigation/tabs/types";
import { StackNavigationProp } from "@react-navigation/stack";
import Markdown from "react-native-markdown-renderer";
import { useMutation } from "@apollo/client";
import { COMPLETE_USER_ACTION } from "modules/Actions";
import { images } from "assets/images";
import Screen from "components/Screen";
import {
  FILTERD_TRACKS_ACTION_LIST,
  GET_ALL_ACTIONS,
  GET_All_Track_and_Action,
  GET_PROGRAM_TRACKS,
  GET_PROGRAM_TRACK_ACTIONS,
} from "modules/Program";
import { default as ProgressImage } from "react-native-image-progress";
import { ActivityIndicator } from "react-native-paper";
import { actionItemAnalytics } from "./ActionsRefactorFunctions";
import { LoggedInUserId } from "services/state";
import { useRecoilValue } from "recoil";

interface Props {
  route: RouteProp<ParamList, "MoreInfoActionDetail">;
  navigation: StackNavigationProp<ParamList, "MoreInfoActionDetail">;
}

const MoreInfoActionDetail: React.FC<Props> = ({ navigation, route }) => {
  let stepData: any, id: any, actionId: any, link: any, urlLink: any, data: any;
  if (route?.params) {
    stepData = route?.params?.stepData;
    id = route?.params?.id;
    data = route?.params?.data;
    actionId = route?.params?.actionId;
    link = route?.params?.link;
    urlLink = route?.params?.urlLink;
  }
  const [completeUserAction] = useMutation(COMPLETE_USER_ACTION, {});
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const [loading, setLoading] = useState(false);

  const handleGetStarted = async () => {
    setLoading(true);
    await completeUserAction({
      variables: { userActionItemId: id },
      refetchQueries: [
        GET_PROGRAM_TRACK_ACTIONS,
        GET_PROGRAM_TRACKS,
        GET_All_Track_and_Action,
        FILTERD_TRACKS_ACTION_LIST,
        GET_ALL_ACTIONS,
      ],
    });
    actionItemAnalytics(
      "action_item_completed",
      loggedInUserId,
      data?.track,
      data?.action,
      stepData
    );
    navigation.goBack();
    setLoading(false);
  };

  const backNavigation = () => {
    navigation.goBack();
  };

  const handleOwnerLink = useCallback(() => {
    if (urlLink) {
      navigation.navigate("WebView", {
        uri: urlLink,
      });
    }
  }, [urlLink]);

  return (
    <Screen style={{ paddingTop: 40, backgroundColor: Colors.warmNaturalType }}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
        alwaysBounceVertical={false}
      >
        <View style={[styles.containerHeader, styles.header]}>
          <TouchableOpacity onPress={backNavigation} style={styles.backButton}>
            <Image
              style={{ tintColor: Colors.mainlyGreen }}
              source={images.backIcon}
            />
          </TouchableOpacity>
          <RegularText style={styles.headerTitle}>
            {stepData?.localeStrings?.callToAction || null}
          </RegularText>
        </View>
        {stepData?.image ? (
          <>
            <ProgressImage
              renderIndicator={() => (
                <ActivityIndicator color={Colors.boldGreenGround} />
              )}
              resizeMode="stretch"
              style={styles.image}
              source={{ uri: stepData?.image?.url }}
            />
            <View style={styles.flexDirection}>
              <RegularText style={styles.source}>
                Provided by
                <TouchableOpacity onPress={handleOwnerLink}>
                  <RegularText style={styles.link}>
                    {link ?? "undefined"}
                  </RegularText>
                </TouchableOpacity>
              </RegularText>
            </View>
          </>
        ) : null}
        <View style={styles.content}>
          <Markdown style={mdStyles}>
            {stepData?.localeStrings?.richDescription ?? ""}
          </Markdown>
          {loading ? (
            <ActivityIndicator
              style={{
                alignItems: "center",
                backgroundColor: Colors.lightGreen,
                height: 44,
                borderRadius: 44,
                paddingHorizontal: 20,
                margin: 10,
              }}
              color={Colors.warmNeutralGround}
              size={"small"}
            />
          ) : (
            <Button
              style={{ margin: 10, backgroundColor: Colors.lightGreen }}
              label={stepData?.localeStrings?.completedButtonText ?? " "}
              onPress={handleGetStarted}
            />
          )}
        </View>
      </ScrollView>
    </Screen>
  );
};

const mdStyles = StyleSheet.create({
  heading2: {
    fontSize: 15,
    fontWeight: "bold",
    textTransform: "uppercase",
    color: Colors.boldGreenGround,
    letterSpacing: 0.5,
    marginBottom: 0,
    paddingHorizontal: 15,
  },
  heading1: {
    fontSize: 15,
    fontWeight: "bold",
    textTransform: "uppercase",
    color: Colors.boldGreenGround,
    letterSpacing: 0.5,
    marginBottom: 0,
    paddingHorizontal: 15,
  },
  heading4: {
    fontSize: 15,
    fontWeight: "bold",
    textTransform: "uppercase",
    color: Colors.boldGreenGround,
    letterSpacing: 0.5,
    marginBottom: 0,
    paddingHorizontal: 15,
  },
  checkbox: {
    paddingBottom: 20,
    paddingHorizontal: 30,
  },
  heading3: {
    fontSize: 13,
    fontWeight: "bold",
    color: Colors.boldGreenGround,
    letterSpacing: 0.5,
    marginBottom: 0,
    paddingHorizontal: 15,
  },
  text: {
    fontSize: 15,
    lineHeight: 19,
    color: Colors.primaryGround900,
    paddingHorizontal: 15,
    marginBottom: 0,
    width: "100%",
    alignSelf: "center",
  },
});

const styles = StyleSheet.create({
  header: {
    marginVertical: 20,
    marginHorizontal: 10,
  },
  backButton: {
    marginLeft: 20,
    marginEnd: 15,
    marginTop: 2,
  },
  headerTitle: {
    fontSize: 14,
    flex: 1,
    textTransform: "uppercase",
    fontWeight: "bold",
    fontFamily: null,
    textAlign: "center",
    marginEnd: 55,
    marginStart: 5,
    color: Colors.mainlyGreen,
  },
  containerHeader: {
    flexDirection: "row",
  },
  image: {
    width: "85%",
    height: undefined,
    aspectRatio: 1.7,
    marginBottom: 10,
    alignSelf: "center",
    resizeMode: "stretch",
    borderRadius: 16,
  },
  container: {
    flexGrow: 1,
  },
  flexDirection: {
    flexDirection: "row",
    justifyContent: "flex-end",
    padding: 20,
  },
  source: {
    color: Colors.mainlyGreen,
    fontSize: 12,
    lineHeight: 22,
    marginRight: 10,
  },
  link: {
    color: Colors.boldBlue,
    textDecorationLine: "underline",
    marginLeft: 5,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    justifyContent: "space-between",
    paddingTop: 35,
    marginBottom: 30,
  },
});

export default MoreInfoActionDetail;
