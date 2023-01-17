import React, { useEffect, useState } from 'react';
import { View, Image, Text, TouchableOpacity } from 'react-native';
import {
  ACTION_DETAILS,
  INCOMPLETE_USER_ACTIONS,
  COMPLETE_USER_ACTION,
  COMPLETE_USER_ACTION_FOR_NUMERIC_VALUE,
} from '../../modules/Actions';
import Colors from 'constants/Colors';
import Button from 'components/Button';
import { useLazyQuery, useMutation } from '@apollo/client';
import { analytics } from 'services/analytics';
import { useSegment } from 'hooks/useSegment';
import { ReactNativeFile } from 'apollo-upload-client';
import { UpdateObjectPicture } from '../../modules/Objects';
import * as mime from 'react-native-mime-types';
import BackBold from 'assets/svg/BackBold.svg';
import { useActionSheet } from '@expo/react-native-action-sheet';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CreateObject, AddAttributes } from '../../modules/Objects/mutations';
import { OBJECT_LIST } from '../../modules/Objects/queries';
import * as ImagePicker from 'expo-image-picker';
import * as ImageManipulator from 'expo-image-manipulator';
import { ActivityIndicator } from 'react-native-paper';
// import { Camera } from 'expo-camera';
import * as Location from 'expo-location';
import { LanguageTranslation } from 'utils/LanguageData';
import LoadingButton from 'components/LoadinButton';
import { useRecoilState, useRecoilValue, useSetRecoilState } from 'recoil';
import {
  FromYouTab,
  LanguageData,
  LoggedInUserId,
  OwnerID,
  PhotoUploadParams,
} from 'services/state';
import {
  GET_PROGRAM_TRACK_ACTIONS,
  IS_USER_LIES_IN_POLYGON_FOR_HOME_LOCATION,
  IS_USER_LIES_IN_POLYGON,
} from 'modules/Program';
import { styles } from './styles';
import moment from 'moment';

interface Props {
  route: any;
  navigation: any
}

const PhotoLocationUpdate: React.FC<Props> = ({ route, navigation }) => {
  const language = useRecoilState(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const paramValues = useRecoilValue<any>(PhotoUploadParams);
  const setFromYouTab = useSetRecoilState(FromYouTab);
  const fromYouTab = useRecoilValue(FromYouTab);
  const { Segment } = useSegment();
  const {
    title,
    treeName,
    stepData,
    userActionList,
    selectedSpecies,
    actionId,
    userActionId,
    objectType,
    trackId,
    userActionItemId,
  } = paramValues;

  let intervalTime = -1;
  const [completeUserAction] = useMutation(COMPLETE_USER_ACTION);
  const [completeUserActionForNumeric] = useMutation(COMPLETE_USER_ACTION_FOR_NUMERIC_VALUE);
  const [file, setFile] = useState(null);
  const [imageData, setImageData] = useState<any>();
  const [image, setImage] = useState();
  const [imageForLoading, setImageForLoading] = useState();
  const [loading, setLoading] = useState(false);
  const [imageLoading, setImageLoading] = useState(false);
  const [btnDis, setBtnDis] = useState(true);
  const [locationFrom, setLocationFrom] = useState('');
  const { showActionSheetWithOptions } = useActionSheet();
  const [updatePicture] = useMutation(UpdateObjectPicture);
  const [latitude, setLatitude] = useState();
  const [longitude, setLongitude] = useState();

  const [createTree] = useMutation(CreateObject, {
    refetchQueries: [{ query: OBJECT_LIST }],
  });
  const [addAtributes] = useMutation(AddAttributes, {
    refetchQueries: [{ query: OBJECT_LIST }],
  });

  useEffect(() => {
    if (stepData) {
      let start = moment(stepData?.startDate).format('YYYY-MM-DD');
      let end = moment(stepData?.endDate);
      let days = end.diff(start, 'days');
      if (days >= 0) {
        intervalTime = days;
      }
    }
  }, []);

  const [userExistInPolygon, { data: userLiesData, loading: userLiesLoading }] = useLazyQuery(
    IS_USER_LIES_IN_POLYGON,
    {
      fetchPolicy: 'network-only',
    }
  );

  const [userExistInPolygonForHome, { data: userLiesHomeData, loading: userLiesHomeLoading }] =
    useLazyQuery(IS_USER_LIES_IN_POLYGON_FOR_HOME_LOCATION, {
      fetchPolicy: 'network-only',
    });

  useEffect(() => {
    (async () => {
      await Location.requestForegroundPermissionsAsync();
      // OpenActionSheet();
    })();
  }, []);

  // const OpenActionSheet = async () => {
  //   const options = [
  //     LanguageTranslation('LIBRARY', language[0]),
  //     LanguageTranslation('CAMERA', language[0]),
  //     LanguageTranslation('cancel', language[0]),
  //   ];
  //   const destructiveButtonIndex = 0;
  //   const cancelButtonIndex = 2;
  //   showActionSheetWithOptions(
  //     {
  //       options,
  //       cancelButtonIndex,
  //       destructiveButtonIndex,
  //     },
  //     async (buttonIndex) => {
  //       callSegmentForPhoto('action item - photo upload completed');
  //       if (buttonIndex === 0) {
  //         const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
  //         if (status === 'granted') {
  //           setImageLoading(true);
  //           let result: any = await ImagePicker.launchImageLibraryAsync({
  //             mediaTypes: ImagePicker.MediaTypeOptions.All,
  //             aspect: [4, 3],
  //             quality: 1,
  //             exif: true,
  //           });
  //           if (!result?.cancelled) {
  //             setImageForLoading(result?.uri);
  //             callSegmentForPhoto('action item - verification photo location started');
  //             if (result?.exif?.GPSLatitude && result?.exif?.GPSLongitude) {
  //               setLatitude(result?.exif?.GPSLatitude);
  //               setLongitude(result?.exif?.GPSLongitude);
  //               let locationData = {
  //                 type: 'Point',
  //                 coordinates: [result?.exif?.GPSLatitude, result?.exif?.GPSLongitude],
  //               };
  //               if (stepData?.itemType?.slug === 'verification-photo-upload-home') {
  //                 await userExistInPolygonForHome({
  //                   variables: { userId: loggedInUserId, photoLocation: locationData },
  //                 });
  //               } else {
  //                 await userExistInPolygon({
  //                   variables: { actionItemId: stepData?.id, photoLocation: locationData },
  //                 });
  //               }
  //               await setDataForImage(result, 'Library', locationData);
  //               setLocationFrom('Photo exif data');
  //             } else {
  //               setBtnDis(false);
  //               await setDataForImage(result, 'Library', null);
  //               setLocationFrom('Photo exif data');
  //             }
  //           } else if (result?.cancelled) {
  //             navigationGoBack();
  //           }
  //         }
  //       } else if (buttonIndex === 1 && !__DEV__) {
  //         const { status } = await Camera.requestCameraPermissionsAsync();
  //         if (status !== 'granted') {
  //           setImageLoading(true);
  //           let result: any = await ImagePicker.launchCameraAsync({
  //             mediaTypes: ImagePicker.MediaTypeOptions.All,
  //             allowsEditing: true,
  //             aspect: [4, 3],
  //             quality: 1,
  //             exif: true,
  //           });
  //           if (!result?.cancelled) {
  //             setImageForLoading(result?.uri);
  //             callSegmentForPhoto('action item - verification photo location started');
  //             await setDataForImage(result, 'Camera', null);
  //           } else if (result?.cancelled) {
  //             navigationGoBack();
  //           }
  //         } else {
  //           setImageLoading(true);
  //           let result: any = await ImagePicker.launchCameraAsync({
  //             mediaTypes: ImagePicker.MediaTypeOptions.All,
  //             allowsEditing: true,
  //             aspect: [4, 3],
  //             quality: 1,
  //             exif: true,
  //           });
  //           if (!result?.cancelled) {
  //             setImageForLoading(result?.uri);
  //             let latitudeValue, longitudeValue, location;
  //             let {status} = await Location.requestForegroundPermissionsAsync();
  //             if(status === 'granted'){
  //               location = await Location.getCurrentPositionAsync();
  //             }
  //             callSegmentForPhoto('action item - verification photo location started');
  //             if (location?.coords?.latitude && location?.coords?.longitude) {
  //               latitudeValue = location?.coords?.latitude;
  //               longitudeValue = location?.coords?.longitude;
  //             }
  //             let locationData = {
  //               type: 'Point',
  //               coordinates: [latitudeValue, longitudeValue],
  //             };
  //             if (stepData?.itemType?.slug === 'verification-photo-upload-home') {
  //               await userExistInPolygonForHome({
  //                 variables: { userId: loggedInUserId, photoLocation: locationData },
  //               });
  //             } else {
  //               await userExistInPolygon({
  //                 variables: { actionItemId: stepData?.id, photoLocation: locationData },
  //               });
  //             }
  //             setLocationFrom('Camera device location');
  //             await setDataForImage(result, 'Camera', location);
  //           } else if (result?.cancelled) {
  //             navigationGoBack();
  //           }
  //         }
  //       }else if (buttonIndex === 1 && __DEV__) {
  //         alert("Not Allowed on simulator")
  //         OpenActionSheet();
  //       }
  //        else if (buttonIndex === 2) {
  //         navigationGoBack();
  //       }
  //     }
  //   );
  // };

  useEffect(() => {
    if (userLiesData && !userLiesLoading) {
      setBtnDis(false);
    }
  }, [userLiesData, userLiesLoading]);

  useEffect(() => {
    if (userLiesHomeData && !userLiesHomeLoading) {
      setBtnDis(false);
    }
  }, [userLiesHomeData, userLiesHomeLoading]);

  // const handleGetStarted = async () => {
  //   setLoading(true);
  //   if (
  //     userLiesData?.actionItems?.nodes?.length > 0 ||
  //     userLiesHomeData?.userSettings?.nodes?.length > 0
  //   ) {
  //     let treeIdIs: any = null;
  //     if (!trackId) {
  //       handlePress(treeIdIs);
  //     } else {
  //       await createTree({
  //         variables: {
  //           name: treeName || 'Apple',
  //           typeId: objectType?.id,
  //           trackId: trackId,
  //         },
  //       }).then((res) => {
  //         treeIdIs = res?.data?.createObject?.object?.id;
  //       });
  //       selectedSpecies?.map(async (item: any) => {
  //         await addAtributes({
  //           variables: {
  //             text: item?.name,
  //             image: item?.photo,
  //             description: item?.description,
  //             objectId: treeIdIs,
  //             attrId: item?.attributeId, // species
  //             valueId: item?.id, // which species
  //           },
  //         });
  //       });
  //       await completeUserAction({
  //         variables: { userActionItemId },
  //         refetchQueries: [GET_PROGRAM_TRACK_ACTIONS],
  //       }).then((response) => {
  //         handlePress(treeIdIs);
  //       });
  //     }
  //   } else {
  //     let dataIs = {
  //       validationDetail: locationFrom,
  //       actionTitle: stepData?.action?.localeStrings?.title,
  //       actionItemDescription: stepData?.name,
  //       actionItemType: stepData?.itemType?.name,
  //       validationStatus: false,
  //       userActionId: userActionId,
  //     };
  //     navigation.replace('ResubmitScreen', {
  //       params: userActionItemId,
  //       analyticsData: dataIs,
  //       location: {
  //         type: 'Point',
  //         coordinates: [latitude, longitude],
  //       },
  //       file: file,
  //     });
  //     setLoading(false);
  //   }
  // };

  const navigationGoBack = () => {
    navigation.goBack();
  };

  const setDataForImage = async (result: any, comingFrom: any, locationData: any) => {
    if (result) {
      let location = locationData;
      let latitude, longitude;
      const manipResult = await ImageManipulator.manipulateAsync(result?.uri, [
        { resize: { width: 100, height: 100 } },
      ]);
      const files = generateRNFile(manipResult?.uri, `picture-${Date.now()}`);
      let substr = result?.exif?.DateTimeOriginal?.substring(0, 10);
      let date = substr?.split(':')?.join('-');
      let finalDate = date;
      if (comingFrom === 'Camera' && finalDate === undefined) {
        finalDate = new Date().toISOString();
      }
      if (!result?.exif?.GPSLatitude) {
        let {status} = await Location.requestForegroundPermissionsAsync();
        if (!location && status === 'granted') {
          location = await Location.getCurrentPositionAsync();
        }
        setLatitude(location?.coords?.latitude);
        setLongitude(location?.coords?.longitude);
      }
      latitude = result?.exif?.GPSLatitude ?? location?.coords?.latitude;
      longitude = result?.exif?.GPSLongitude ?? location?.coords?.longitude;
      if (
        stepData?.itemType?.slug === 'verification-photo-upload-home' ||
        (finalDate >= stepData?.startDate && stepData?.endDate >= finalDate)
      ) {
        setFile(files);
        setImageData(result);
        setImageLoading(false);
        setImage(result?.uri);
        setLoading(false);
      } else {
        let dataIs = {
          validationDetail: comingFrom === 'Library' ? 'Photo exif data' : 'Camera device location',
          actionTitle: stepData?.action?.localeStrings?.title,
          actionItemDescription: stepData?.name,
          actionItemType: stepData?.itemType?.name,
          validationStatus: false,
          userActionId: userActionId,
        };
        navigation.replace('ResubmitScreen', {
          params: userActionItemId,
          analyticsData: dataIs,
          imageNotlie: true,
          location: {
            type: 'Point',
            coordinates: [latitude, longitude],
          },
          file: files,
        });
      }
    }
  };

  const generateRNFile = (uri: any, name: any) => {
    return uri
      ? new ReactNativeFile({
        uri,
        type: mime.lookup(uri) || 'image',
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
        name: actionName, data: {
          title: title,
        }
      });
    }
  };

  const AnalyticsPhotoValidation = (actionName: string, userActionId: any) => {
    analytics.track(actionName, {
      validationDetail: locationFrom,
      actionTitle: stepData?.action?.localeStrings?.title,
      actionItemDescription: stepData?.name,
      actionItemType: stepData?.itemType?.name,
      validationStatus: 1,
      userActionId: userActionId,
    });
    Segment?.cio?.track(loggedInUserId, {
      name: actionName, data: {
        validationDetail: locationFrom,
        actionTitle: stepData?.localeStrings?.title,
        actionItemDescription: stepData?.itemType?.name,
        actionItemType: stepData?.itemType?.name,
        validationStatus: 1,
        userActionId: userActionId,
      }
    });
  };

  const handlePress = async (treeIdIs: any) => {
    let finalDate = null;
    if (imageData?.exif?.DateTimeOriginal) {
      const dateTime = imageData?.exif?.DateTimeOriginal;
      let substr = dateTime.substring(0, 10);
      let orignalDate = substr.split(':').join('-');
      finalDate = new Date(orignalDate).toISOString();
    }
    callSegmentForPhoto('action item - verification photo upload started');
    const SelectedUserActionItem = userActionList?.find(
      (item: any) => item?.actionItem?.id === stepData.id
    );
    if (treeIdIs) {
      await updatePicture({
        variables: { objectPicture: file, objectId: treeIdIs },
      }).then(async (res) => {
        await AsyncStorage.removeItem('TREE_ID');
      });
    }

    await completeUserActionForNumeric({
      variables: {
        userActionItemId: SelectedUserActionItem?.id || userActionItemId,
        image: file,
        numeric: 1,
        DateTime: finalDate,
        location: {
          type: 'Point',
          coordinates: [latitude, longitude],
        },
      },
      refetchQueries: [ACTION_DETAILS, GET_PROGRAM_TRACK_ACTIONS, INCOMPLETE_USER_ACTIONS],
    })
      .then((response) => {
        AnalyticsPhotoValidation('photo validation', userActionId);
        setLoading(false);
        callSegmentForPhoto('action item - verification photo upload completed');
        if (stepData?.itemType?.slug === 'update-object-avatar-image') {
          navigation.navigate('RegisterSuccessScreen', {
            id: actionId,
            data: response,
            objectName: treeName,
          });
        } else if (fromYouTab) {
          setFromYouTab(false);
          navigation.navigate('TreeActionScreen', { id: actionId });
        } else {
          navigation.navigate('PhotoUploadSuccessScreen', { id: actionId, res: response });
        }
      })
      .catch((error) => {
        console.log('error: ', error);
      });
  };
  return (
    <View style={styles.photoLocationContainer}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <BackBold width={18} color={Colors.touchResponsiveItems} />
      </TouchableOpacity>
      {!imageLoading ? (
        <>
          {image ? (
            <>
              <View style={styles.photoLocationImageView}>
                <Image style={styles.photoLocationImage} source={{ uri: image }} />
              </View>
              {loading ? (
                <LoadingButton containerStyle={styles.photoLocationLoadingBtn} />
              ) : (
                <>
                  {latitude === undefined && longitude === undefined ? (
                    <View
                      style={{
                        width: '100%',
                        height: 251,
                        backgroundColor: Colors.warmNeutralGround,
                        position: 'absolute',
                        top: 300,
                      }}
                    >
                      <Text style={styles.photoLocationTitle}>
                        Are you where you took the photo?
                      </Text>
                      <Button
                        style={styles.photoLocationApprovelBtn}
                        label="Yes"
                        onPress={() =>
                          navigation.replace('ActionLocationNeededScreen', {
                            locationFrom,
                            file: file,
                          })
                        }
                      />
                      <Button
                        style={styles.photoLocationApprovelBtn}
                        label="No"
                        onPress={() => {
                          let dataIs = {
                            validationDetail: locationFrom,
                            actionTitle: stepData?.action?.localeStrings?.title,
                            actionItemDescription: stepData?.name,
                            actionItemType: stepData?.itemType?.name,
                            validationStatus: false,
                            userActionId: userActionId,
                          };
                          navigation.replace('ResubmitScreen', {
                            params: userActionItemId,
                            analyticsData: dataIs,
                            file: file,
                          });
                        }}
                      />
                    </View>
                  ) : (
                    <>
                      {loading ? (
                        <View style={styles.photoLocationLoadingBtn}>
                          <ActivityIndicator size={'small'} color={Colors.warmNaturalType} />
                        </View>
                      ) : (
                        <Button
                          style={styles.photoLocationButton}
                          disabled={btnDis}
                          label={stepData?.localeStrings?.completedButtonText || 'Got it'}
                          // onPress={handleGetStarted}
                        />
                      )}
                    </>
                  )}
                </>
              )}
            </>
          ) : null}
        </>
      ) : (
        <View style={styles.photoLocationImageViewForLoading}>
          <Image resizeMode='contain' style={styles.photoLocationImageForLoading} source={{ uri: imageForLoading }} />
          <View
            style={{
              width: '100%',
              height: 151,
              backgroundColor: Colors.warmNeutralGround,
              position: 'absolute'
            }}>{imageForLoading &&
              <Text style={styles.photoLocationTitle}>
                {LanguageTranslation('PHOTO_WAIT_PROCESSING', language[0])}
              </Text>}
            <ActivityIndicator
              style={[{ width: '100%', marginTop: 100, position: 'absolute' }]}
              color={Colors.black}
              size="small"
            />
          </View>
        </View>
      )}
    </View>
  );
};

export default PhotoLocationUpdate;
