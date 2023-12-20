import React from "react";
import {
  ScrollView,
  View,
  Image,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import RegularText from "components/RegularText";
import Colors from "constants/Colors";
import { RouteProp } from "@react-navigation/native";
import { ParamList } from "navigation/tabs/types";
import { StackNavigationProp } from "@react-navigation/stack";
import { default as ProgressImage } from "react-native-image-progress";
import Markdown from "react-native-markdown-display";
import * as ImagePicker from "expo-image-picker";
import BackArrow from "assets/svg/back-dark.svg";
import { analytics } from "services/analytics";
import { useSegment } from "../../../hooks/useSegment";
import PhotoUpload from "assets/svg/photo-upload.svg";
import { ActivityIndicator } from "react-native-paper";
import { useRecoilValue, useSetRecoilState } from "recoil";
import { FromYouTab, LoggedInUserId, PhotoUploadParams } from "services/state";

interface Props {
  route: RouteProp<ParamList, "MoreInfoActionDetail">;
  navigation: StackNavigationProp<ParamList, "MoreInfoActionDetail">;
}

const DetailPhotoUpload: React.FC<Props> = ({ navigation, route }) => {
  const paramValues = useRecoilValue(PhotoUploadParams);
  const photoUploadParam = useSetRecoilState(PhotoUploadParams);
  const { simplePhotoUplloading, stepDataObject } = route?.params;
  const selectMatureTreeValue = route?.params?.selectMatureTree;
  const fromYouTab = useRecoilValue(FromYouTab);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const {
    stepData,
    id,
    actionId,
    title,
    treeName,
    trackId,
    userActionId,
    selectedSpecies,
    userActionList,
    selectMatureTree,
    objectType,
    userActionItemId,
  }: any = paramValues;
  const { Segment } = useSegment();

  const handleGetStarted = async () => {
    analytics.track("action item - photo upload started", { title });
    Segment?.cio?.track(loggedInUserId, {
      name: "action item - photo upload started",
      data: {
        title,
      },
    });
    const paramsValues = {
      stepData,
      userActionItemId: id ? id : userActionItemId,
      selectedSpecies,
      userActionList,
      userActionId,
      selectMatureTree,
      actionId,
      treeName,
      objectType,
      trackId,
      title,
      from: route?.params?.from
    };
    photoUploadParam(paramsValues);
    await ImagePicker.requestMediaLibraryPermissionsAsync();
    await ImagePicker.requestCameraPermissionsAsync();
    if (route?.params?.userLocationSetup) {
      navigation.navigate("PhotoLocationUpdate", { paramValues });
    } else {
      navigation.navigate("PhotoUpload", {
        selectMatureTree: selectMatureTreeValue,
        stepDataObject,
        paramValues,
        simplePhotoUplloading,
        from: route?.params?.from
      });
    }
  };

  const backNavigation = () => {
    if (route?.params?.userLocationSetup) {
      if (fromYouTab) {
        navigation.navigate("TreeActionScreen", { id: actionId });
      } else {
        navigation.navigate("ActionScreenNew", { id: actionId, from: route?.params?.from  });
      }
    } else {
      navigation.goBack();
    }
  };

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      alwaysBounceVertical={false}
    >
      <View style={[styles.containerHeader, styles.header]}>
        <TouchableOpacity onPress={backNavigation} style={styles.backButton}>
          <BackArrow />
        </TouchableOpacity>
      </View>
      {stepData?.url ? (
        <View style={{ justifyContent: "center", alignItems: "center" }}>
          <ProgressImage
            renderIndicator={() => (
              <ActivityIndicator color={Colors.boldGreenGround} />
            )}
            style={styles.image}
            borderTopLeftRadius={16}
            borderBottomRightRadius={16}
            source={{ uri: stepData?.url }}
          />
        </View>
      ) : (
        <View style={{ justifyContent: "center", alignItems: "center" }}>
          <ProgressImage
            renderIndicator={() => (
              <ActivityIndicator color={Colors.boldGreenGround} />
            )}
            style={styles.image}
            borderTopLeftRadius={16}
            borderBottomRightRadius={16}
            source={{ uri: stepData?.image?.url }}
          />
        </View>
      )}
      <View style={styles.content}>
        <View>
          <RegularText style={styles.headerTitle}>
            {stepData?.localeStrings?.callToAction || null}
          </RegularText>
          <Markdown style={mdStyles}>
            {stepData?.localeStrings?.richDescription ?? ""}
          </Markdown>
        </View>
        <TouchableOpacity
          style={styles.captureImage}
          onPress={handleGetStarted}
        >
          <PhotoUpload />
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const mdStyles = StyleSheet.create({
  checkbox: {
    paddingBottom: 20,
  },
  heading1: {
    fontSize: 13,
    fontWeight: "bold",
    color: Colors.touchResponsiveItems,
    letterSpacing: 0.5,
    marginBottom: 0,
    textAlign: "center",
  },
  heading2: {
    fontSize: 15,
    fontWeight: "bold",
    textTransform: "uppercase",
    color: Colors.touchResponsiveItems,
    letterSpacing: 0.5,
    marginBottom: 0,
    textAlign: "center",
  },
  heading3: {
    fontSize: 13,
    fontWeight: "bold",
    color: Colors.touchResponsiveItems,
    letterSpacing: 0.5,
    marginBottom: 0,
    textAlign: "center",
  },
  list_item: {
    color: "black",
    paddingVertical: 10,
  },
  bullet_list: {
    marginVertical: 10,
  },
  body: {
    fontSize: 15,
    lineHeight: 19,
    color: Colors.lowContrastGround800,
    marginBottom: 0,
    alignSelf: "center",
  },
});

const styles = StyleSheet.create({
  header: {
    marginVertical: 10,
    marginHorizontal: 10,
  },
  backButton: {
    marginTop: 2,
    height:44,
    width:44,
    justifyContent:'center',
    alignItems:'center'
  },
  headerTitle: {
    fontSize: 24,
    lineHeight: 25,
    fontWeight: "bold",
    color: Colors.lowContrastGround800,
    textAlign: "center",
  },
  containerHeader: {
    flexDirection: "row",
  },
  captureImage: {
    alignItems: "center",
    marginVertical: 50,
  },
  image: {
    width: "85%",
    height: undefined,
    aspectRatio: 1.7,
    marginBottom: 10,
    alignSelf: "center",
    resizeMode: "stretch",
    borderTopLeftRadius: 16,
    borderBottomRightRadius: 16,
  },
  container: {
    paddingBottom: 20,
    backgroundColor: Colors.warmNeutralGround,
    flexGrow: 1,
    marginTop: 40,
  },
  flexDirection: {
    flexDirection: "row",
    justifyContent: "flex-end",
    padding: 20,
  },
  source: {
    color: Colors.lightGround400,
    fontSize: 12,
    lineHeight: 22,
    marginRight: 10,
  },
  link: {
    color: Colors.white,
    marginLeft: 5,
  },
  content: {
    paddingHorizontal: 30,
    paddingTop: 13,
    marginBottom: 30,
  },
});

export default DetailPhotoUpload;
