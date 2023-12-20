import React, { useEffect, useState } from "react";
import { View, Image, TouchableOpacity, Text, ScrollView } from "react-native";
import {
  ACTION_DETAILS,
  INCOMPLETE_USER_ACTIONS,
  COMPLETE_USER_ACTION_WITH_OBJECT,
  COMPLETE_USER_ACTION,
  GET_TRACK_NAME,
  GET_ACTION_NAME,
} from "../../modules/Actions";
import Colors from "constants/Colors";
import Button from "components/Button";
import { useMutation, useQuery } from "@apollo/client";
import TitleText from "components/TitleText";
import { analytics } from "services/analytics";
import { useSegment } from "hooks/useSegment";
import { ReactNativeFile } from "apollo-upload-client";
import {
  AddAttributes,
  CreateObject,
  OBJECT_LIST,
  UpdateObjectPictureWithLocation,
} from "modules/Objects";
import global from "../../services/global";
import * as mime from "react-native-mime-types";
import BackBold from "assets/svg/BackBold.svg";
import { useActionSheet } from "@expo/react-native-action-sheet";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as ImagePicker from "expo-image-picker";
import * as ImageManipulator from "expo-image-manipulator";
import { ActivityIndicator } from "react-native-paper";
import * as Location from "expo-location";
import { LanguageTranslation } from "utils/LanguageData";
import LoadingButton from "components/LoadinButton";
import { useRecoilState, useRecoilValue, useSetRecoilState } from "recoil";
import {
  FromYouTab,
  LanguageData,
  LoggedInUserId,
  PhotoUploadParams,
} from "services/state";
import {
  FILTERD_TRACKS_ACTION_LIST,
  GET_ALL_ACTIONS,
  GET_All_Track_and_Action,
  GET_PROGRAM_OBJECT_CARE_ACTIONS,
  GET_PROGRAM_TRACK_ACTIONS,
  GET_SINGLE_TRACK_NAME,
} from "modules/Program";
import { styles } from "./styles";
import { actionItemAnalytics } from "screens/ActionScreen/components/ActionsRefactorFunctions";

interface Props {
  route: any;
  navigation: any;
}
const PhotoUploadScreen: React.FC<Props> = ({ route, navigation }) => {
  const language = useRecoilState(LanguageData);
  const { simplePhotoUplloading, stepDataObject } = route?.params;
  const selectMatureTree = route?.params?.selectMatureTree;
  const { Segment } = useSegment();
  const [completeUserActionWithObject] = useMutation(
    COMPLETE_USER_ACTION_WITH_OBJECT
  );
  const [completeUserAction, { loading: userActionLoading }] =
    useMutation(COMPLETE_USER_ACTION);
  const [file, setFile] = useState();
  const [imageData, setImageData] = useState<any>();
  const [image, setImage] = useState();
  const [imageForLoading, setImageForLoading] = useState();
  const [loading, setLoading] = useState(false);
  const [specificLoading, setSpecificLoading] = useState(false);
  const [imageLoading, setImageLoading] = useState(false);
  const { showActionSheetWithOptions } = useActionSheet();

  const [updatePicture, { loading: pictureLoading }] = useMutation(
    UpdateObjectPictureWithLocation
  );
  const [latitude, setLatitude] = useState();
  const [longitude, setLongitude] = useState();
  const paramValues = useRecoilValue<any>(PhotoUploadParams);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const setFromYouTab = useSetRecoilState(FromYouTab);
  const fromYouTab = useRecoilValue(FromYouTab);
  const {
    title,
    treeName,
    stepData,
    userActionList,
    selectedSpecies,
    actionId,
    objectType,
    trackId,
    userActionItemId,
  } = paramValues;

  const [createTree, { loading: treeCreateLoading }] = useMutation(
    CreateObject,
    {
      refetchQueries: [{ query: OBJECT_LIST }],
    }
  );
  const [addAtributes, { loading: attributeLoading }] = useMutation(
    AddAttributes,
    {
      refetchQueries: [{ query: OBJECT_LIST }],
    }
  );

  const { data: trackData } = useQuery(GET_TRACK_NAME, {
    variables: { trackId: trackId },
    fetchPolicy: "network-only",
  });

  const { data: actionData } = useQuery(GET_ACTION_NAME, {
    variables: { actionId: actionId },
    fetchPolicy: "network-only",
  });

  const { data: singleTrackdata } = useQuery(GET_SINGLE_TRACK_NAME, {
    variables: { trackId },
    fetchPolicy: "no-cache",
  });

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      OpenActionSheet();
      if (status === "granted") {
        let location: any = await Location.getCurrentPositionAsync({});
        setLatitude(location?.coords?.latitude);
        setLongitude(location?.coords?.longitude);
      }
    })();
  }, []);

  useEffect(() => {
    if (simplePhotoUplloading && file) {
      handleGetStarted();
    }
  }, [specificLoading]);

  const handleGetStarted = async () => {
    setLoading(true);
    let treeIdIs: any = null;
    if (!trackId) {
            handlePress(treeIdIs);
    } else {
      await createTree({
        variables: {
          name: treeName || "Apple",
          typeId: objectType?.id,
          trackId: trackId,
        },
      }).then((res) => {
        treeIdIs = res?.data?.createObject?.object?.id;
      });

      selectedSpecies?.map(async (item: any) => {
        await addAtributes({
          variables: {
            text: item?.name,
            image: item?.photo,
            description: item?.description,
            objectId: treeIdIs,
            attrId: item?.attributeId, // species
            valueId: item?.id, // which species
          },
        });
      });
      if (selectedSpecies?.length > 0 && actionData) {
        actionData.action = { ...actionData?.action, selectedSpecies };
      }
      actionItemAnalytics(
        "action_item_completed",
        loggedInUserId,
        trackData?.track,
        actionData?.action,
        stepData
      );
      if (treeIdIs) {
        await completeUserActionWithObject({
          variables: { objectId: treeIdIs, userActionItemId },
          refetchQueries: [GET_PROGRAM_TRACK_ACTIONS],
        }).then((response) => {
          handlePress(treeIdIs);
        });
      } else {
        await completeUserAction({
          variables: { userActionItemId },
          refetchQueries: [
            GET_PROGRAM_TRACK_ACTIONS,
            GET_All_Track_and_Action,
            FILTERD_TRACKS_ACTION_LIST,
            GET_ALL_ACTIONS,
          ],
        }).then((response) => {
          handlePress(treeIdIs);
        });
      }
    }
  };

  const OpenActionSheet = () => {
    const options = [
      LanguageTranslation("LIBRARY", language[0]),
      LanguageTranslation("CAMERA", language[0]),
      LanguageTranslation("cancel", language[0]),
    ];
    const destructiveButtonIndex = 0;
    const cancelButtonIndex = 2;

    showActionSheetWithOptions(
      {
        options,
        cancelButtonIndex,
        destructiveButtonIndex,
      },
      async (buttonIndex) => {
        callSegmentForPhoto("action item - photo upload completed");
        if (buttonIndex === 0) {
          const { status } =
            await ImagePicker.requestMediaLibraryPermissionsAsync();
          if (status === "granted") {
            let result: any = await ImagePicker.launchImageLibraryAsync({
              mediaTypes: ImagePicker.MediaTypeOptions.All,
              quality: 1,
              exif: true,
            });
            if (!result?.cancelled) {
              setImageForLoading(result?.uri);
              callSegmentForPhoto(
                "action item - verification photo location started"
              );
              if (!result?.exif?.GPSLatitude || !result?.exif?.GPSLongitude) {
              } else {
                setLatitude(result?.exif?.GPSLatitude);
                setLongitude(result?.exif?.GPSLongitude);
              }
              setImageLoading(true);
              setDataForImage(result);
            } else if (result?.cancelled) {
              navigationGoBack();
            }
          } else {
            alert("Permission denied for library");
            navigation.pop();
          }
        } else if (buttonIndex === 1) {
          const { status } = await ImagePicker.requestCameraPermissionsAsync();
          if (status !== "granted") {
            let result: any = await ImagePicker.launchCameraAsync({
              mediaTypes: ImagePicker.MediaTypeOptions.All,
              allowsEditing: true,
              quality: 1,
              exif: true,
            });
            if (!result?.cancelled) {
              setImageForLoading(result?.uri);
              callSegmentForPhoto(
                "action item - verification photo location started"
              );
              setImageLoading(true);
              setDataForImage(result);
            } else if (result?.cancelled) {
              navigationGoBack();
            }
          } else {
            let result: any = await ImagePicker.launchCameraAsync({
              mediaTypes: ImagePicker.MediaTypeOptions.All,
              allowsEditing: true,
              quality: 1,
              exif: true,
            });
            if (!result?.cancelled) {
              setImageForLoading(result?.uri);
              callSegmentForPhoto(
                "action item - verification photo location started"
              );
              setImageLoading(true);
              setDataForImage(result);
            } else if (result?.cancelled) {
              navigationGoBack();
            }
          }
        } else if (buttonIndex === 1 && __DEV__) {
          alert("Not Allowed on simulator");
          OpenActionSheet();
        } else if (buttonIndex === 2) {
          navigationGoBack();
        }
      }
    );
  };

  const navigationGoBack = () => {
    navigation.goBack();
  };

  const setDataForImage = async (result: any) => {
    if (result) {
      let manip;
      if (result?.height <= result?.width) {
        manip = await ImageManipulator.manipulateAsync(result?.uri, [
          { resize: { width: 1000 } },
        ]);
      } else {
        manip = await ImageManipulator.manipulateAsync(result?.uri, [
          { resize: { height: 1000 } },
        ]);
      }
      const fileValue = generateRNFile(manip?.uri, `picture-${Date.now()}`);
      setFile(fileValue);
      setImageData(result);
      setImage(result?.uri);
      setLoading(false);
      if (simplePhotoUplloading) {
        setSpecificLoading(true);
      }
    }
  };

  const generateRNFile = (uri: any, name: any) => {
    return uri
      ? new ReactNativeFile({
          uri,
          type: mime.lookup(uri) || "image",
          name,
        })
      : null;
  };

  const callSegmentForPhoto = (actionName: string) => {
    if (title) {
      analytics.track(actionName, {
        title: title,
      });
      Segment?.cio?.track(loggedInUserId, {
        name: actionName,
        data: {
          title: title,
        },
      });
    }
  };

  const handlePress = async (treeIdIs: any) => {
    let finalDate = null;
    if (imageData?.exif?.DateTimeOriginal) {
      const dateTime = imageData?.exif?.DateTimeOriginal;
      let substr = dateTime.substring(0, 10);
      let orignalDate = substr.split(":").join("-");
      finalDate = new Date(orignalDate).toISOString();
    }
    callSegmentForPhoto("action item - verification photo upload started");
    const SelectedUserActionItem = userActionList?.find(
      (item: any) => item?.actionItem?.id === stepData.id
    );
    if (treeIdIs) {
      await updatePicture({
        variables: {
          objectPicture: file,
          objectId: treeIdIs,
          location: {
            type: "Point",
            coordinates: [latitude, longitude],
          },
        },
      }).then(async (res) => {
        await AsyncStorage.removeItem("TREE_ID");
      });
    }
    if (treeIdIs) {
      await completeUserActionWithObject({
        variables: {
          objectId: treeIdIs,
          userActionItemId: SelectedUserActionItem?.id || userActionItemId,
          image: file,
          DateTime: finalDate,
          location: {
            type: "Point",
            coordinates: [latitude, longitude],
          },
        },
        refetchQueries: [
          ACTION_DETAILS,
          GET_PROGRAM_OBJECT_CARE_ACTIONS,
          GET_PROGRAM_TRACK_ACTIONS,
          INCOMPLETE_USER_ACTIONS,
        ],
      })
        .then((response) => {
          setLoading(false);
          callSegmentForPhoto(
            "action item - verification photo upload completed"
          );
          if (stepData?.itemType?.name === "update object avatar image") {
            if (!simplePhotoUplloading) {
              if (fromYouTab) {
                setFromYouTab(false);
                navigation.navigate("TreeActionScreen", {
                  id: actionId,
                  objectId: treeIdIs,
                });
              } else {
                navigation.navigate("ActionScreen", {
                  id: actionId,
                  objectId: treeIdIs,
                });
              }
            } else {
              navigation.replace("RegisterSuccessScreen", {
                id: actionId,
                data: response,
                objectName: treeName,
              });
            }
          } else {
            if (fromYouTab) {
              setFromYouTab(false);
              navigation.navigate("TreeActionScreen", {
                id: actionId,
                objectId: treeIdIs,
              });
            } else {
              navigation.navigate("ActionScreenNew", {
                id: actionId,
                objectId: treeIdIs,
                from: route?.params?.from
              });
            }
          }
        })
        .catch((error) => {});
    } else {
      if (selectedSpecies?.length > 0) {
        actionData.action = { ...actionData?.action, selectedSpecies };
      }
      actionItemAnalytics(
        "action_item_completed",
        loggedInUserId,
        trackData?.track,
        actionData?.action,
        stepData
      );
      await completeUserAction({
        variables: {
          userActionItemId: SelectedUserActionItem?.id || userActionItemId,
          image: file,
          DateTime: finalDate,
          location: {
            type: "Point",
            coordinates: [latitude, longitude],
          },
        },
        refetchQueries: [
          GET_All_Track_and_Action,
          FILTERD_TRACKS_ACTION_LIST,
          GET_ALL_ACTIONS,
          ACTION_DETAILS,
          GET_PROGRAM_OBJECT_CARE_ACTIONS,
          GET_PROGRAM_TRACK_ACTIONS,
          INCOMPLETE_USER_ACTIONS,
        ],
      })
        .then((response) => {
          setLoading(false);
          callSegmentForPhoto(
            "action item - verification photo upload completed"
          );
          if (stepData?.itemType?.name === "update object avatar image") {
            if (!simplePhotoUplloading) {
              if (fromYouTab) {
                setFromYouTab(false);
                navigation.navigate("TreeActionScreen", { id: actionId });
              } else {
                if (
                  global.navigation_tap === "PathDiscoverScreen" ||
                  global.previous_screen === "path_detail"
                ) {
                  navigation.navigate("ActionScreenNew", { id: actionId, from: route?.params?.from });
                  return;
                }
                navigation.navigate("ActionScreen", { id: actionId });
              }
            } else {
              navigation.replace("RegisterSuccessScreen", {
                id: actionId,
                data: response,
                objectName: treeName,
              });
            }
          } else {
            if (fromYouTab) {
              setFromYouTab(false);
              navigation.navigate("TreeActionScreen", { id: actionId });
            } else {
              if (
                global.navigation_tap === "PathDiscoverScreen" ||
                global.previous_screen === "path_detail"
              ) {
                navigation.navigate("ActionScreenNew", { id: actionId, from: route?.params?.from });
                return;
              }
              navigation.navigate("ActionScreenNew", { id: actionId, from: route?.params?.from });
            }
          }
        })
        .catch((error) => {});
    }
  };

  return (
    <View style={styles.photoLocationContainer}>
      <ScrollView
        style={{ flexGrow: 1, backgroundColor: Colors.warmNeutralGround }}
        bounces={false}
        showsVerticalScrollIndicator={false}
      >
        <TouchableOpacity
          style={styles.backButton}
          disabled={
            imageLoading ||
            loading ||
            userActionLoading ||
            attributeLoading ||
            treeCreateLoading ||
            pictureLoading
              ? true
              : false
          }
          onPress={() => navigation.goBack()}
        >
          <BackBold width={18} color={Colors.touchResponsiveItems} />
        </TouchableOpacity>
        {imageForLoading ? (
          <>
            {image ? (
              <>
                <View style={styles.photoUploadImageView}>
                  <View style={styles.photoUploadStayTune} opacity={0.8}>
                    <TitleText style={styles.photoUploadTitle}>
                      {route?.params?.paramValues?.stepData?.localeStrings
                        ?.richCompletionConfirmation ||
                        "Stay tuned, we will notify you as soon as the image is verified."}
                    </TitleText>
                  </View>
                  <Image
                    style={styles.photoUploadImage}
                    source={{ uri: image }}
                  />
                </View>
                {loading ? (
                  <LoadingButton
                    containerStyle={styles.photoUploadLoadingBtn}
                  />
                ) : (
                  <Button
                    labelStyle={{ color: "#FFFF" }}
                    style={styles.photoUploadButton}
                    label={
                      route?.params?.paramValues?.stepData?.localeStrings
                        ?.completedButtonText || "Got it"
                    }
                    onPress={handleGetStarted}
                  />
                )}
              </>
            ) : null}
          </>
        ) : (
          <View style={styles.photoLocationImageViewForLoading}>
            <Image
              resizeMode="contain"
              style={styles.photoLocationImageForLoading}
              source={{ uri: imageForLoading }}
            />
            <View
              style={{
                width: "100%",
                height: 170,
                backgroundColor: Colors.warmNeutralGround,
              }}
            >
              {imageForLoading && (
                <Text style={styles.photoLocationTitle}>
                  {LanguageTranslation("PHOTO_WAIT_PROCESSING", language[0])}
                </Text>
              )}
              <ActivityIndicator
                style={[
                  { width: "100%", marginTop: 100, position: "absolute" },
                ]}
                color={Colors.black}
                size="small"
              />
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

export default PhotoUploadScreen;
