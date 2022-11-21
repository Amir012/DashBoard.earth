import React, { useEffect, useState } from 'react';
import { SafeAreaView, ScrollView, Image, Text, TouchableOpacity, View } from 'react-native';
import Button from 'components/Button';
import BackIcon from 'assets/svg/back.svg';
import { LanguageData, LoggedInUserId, PhotoUploadParams } from 'services/state';
import { useRecoilState, useRecoilValue } from 'recoil';
import { analytics } from 'services/analytics';
import { LanguageTranslation } from 'utils/LanguageData';
import { styles } from './styles';
import * as Location from 'expo-location';
import { useLazyQuery, useMutation, useQuery } from '@apollo/client';
import { CreateObject, AddAttributes } from 'modules/Objects/mutations';
import { OBJECT_LIST } from 'modules/Objects';
import { CURRENT_USER_DATA_AND_TREES } from 'modules/Auth';
import {
  ACTION_DETAILS,
  INCOMPLETE_USER_ACTIONS,
  COMPLETE_USER_ACTION,
  COMPLETE_USER_ACTION_FOR_NUMERIC_VALUE,
} from '../../modules/Actions';
import {
  GET_PROGRAM_OBJECT_CARE_ACTIONS,
  GET_PROGRAM_TRACK_ACTIONS,
  GET_USER_LOCATION_BY_COORDS,
  IS_USER_LIES_IN_POLYGON,
  IS_USER_LIES_IN_POLYGON_FOR_HOME_LOCATION,
} from 'modules/Program';
import { useSegment } from 'hooks/useSegment';
import { UpdateObjectPicture } from '../../modules/Objects';
import AsyncStorage from '@react-native-async-storage/async-storage';
import moment from 'moment';
import LoadingButton from 'components/LoadinButton';

interface Props {}

const ActionLocationNeededScreen: React.FC<Props> = ({ navigation, route }) => {
  const paramValues = useRecoilValue(PhotoUploadParams);
  const {
    userActionItemId,
    title,
    treeName,
    stepData,
    userActionList,
    selectedSpecies,
    objectType,
    userActionId,
    actionId,
    trackId,
  } = paramValues;
  GET_USER_LOCATION_BY_COORDS;
  const { file, locationFrom } = route?.params;
  const language = useRecoilState(LanguageData);
  const { Segment } = useSegment();
  const [latitude, setLatitude] = useState('');
  const [alreadyLocation, isAlreadyLocation] = useState(null);
  const [longitude, setLongitude] = useState('');
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const [loading, setLoading] = useState(false);
  const [createTree] = useMutation(CreateObject, {
    refetchQueries: [{ query: OBJECT_LIST }],
  });
  const [addAtributes] = useMutation(AddAttributes, {
    refetchQueries: [{ query: OBJECT_LIST }],
  });
  const { data: locationData, loading: locationLoading } = useQuery(GET_USER_LOCATION_BY_COORDS, {
    variables: { userId: loggedInUserId },
    fetchPolicy: 'network-only',
  });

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

  const [updatePicture] = useMutation(UpdateObjectPicture);
  const [completeUserAction] = useMutation(COMPLETE_USER_ACTION);
  const [completeUserActionForNumeric] = useMutation(COMPLETE_USER_ACTION_FOR_NUMERIC_VALUE);

  const getLocation = async () => {
    setLoading(true);
    let latitudeValue, longitudeValue, location;
    let access = await Location.requestForegroundPermissionsAsync();
    if (access?.granted) {
      location = await Location.getCurrentPositionAsync({});
    }
    setLatitude(location?.coords?.latitude);
    setLongitude(location?.coords?.longitude);
    if (location?.coords?.latitude && location?.coords?.longitude) {
      latitudeValue = location?.coords?.latitude;
      longitudeValue = location?.coords?.longitude;
    }
    let locationData = {
      type: 'Point',
      coordinates: [latitudeValue, longitudeValue],
    };
    if (stepData?.itemType?.slug === 'verification-photo-upload-home') {
      await userExistInPolygonForHome({
        variables: { userId: loggedInUserId, photoLocation: locationData },
      });
    } else {
      await userExistInPolygon({
        variables: { actionItemId: stepData?.id, photoLocation: locationData },
      });
    }
  };

  useEffect(() => {
    if (userLiesData && !userLiesLoading) {
      handleGetStarted();
    }
  }, [userLiesData, userLiesLoading]);

  useEffect(() => {
    if (userLiesHomeData && !userLiesHomeLoading) {
      handleGetStarted();
    }
  }, [userLiesHomeData, userLiesHomeLoading]);

  useEffect(() => {
    if (locationData?.userLocations?.nodes?.length > 0 && !locationLoading) {
      isAlreadyLocation(locationData?.userLocations?.nodes[0]?.coords);
    }
  }, [locationData, locationLoading]);

  const goToResubmitScreen = () => {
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
      location: latitude
        ? {
            type: 'Point',
            coordinates: [latitude, longitude],
          }
        : null,
      file: file,
    });
  };

  const handleGetStarted = async () => {
    setLoading(true);
    let treeIdIs: any = null;
    if (
      userLiesData?.actionItems?.nodes?.length > 0 ||
      userLiesHomeData?.userSettings?.nodes?.length > 0
    ) {
      if (!trackId) {
        handlePress(treeIdIs);
      } else {
        await createTree({
          variables: {
            name: treeName || 'Apple',
            typeId: objectType?.id,
            trackId: trackId,
          },
        }).then((res) => {
          treeIdIs = res?.data?.createObject?.object?.id;
        });
        selectedSpecies?.map(async (item) => {
          await addAtributes({
            variables: {
              text: item?.name,
              image: item?.photo,
              description: item?.description,
              objectId: treeIdIs,
              attrId: item?.attributeId, // species
              valueId: item?.id, // which species
            },
            refetchQueries: [CURRENT_USER_DATA_AND_TREES],
          });
        });
        await completeUserAction({
          variables: { userActionItemId },
          refetchQueries: [GET_PROGRAM_TRACK_ACTIONS],
        }).then((response) => {
          handlePress(treeIdIs);
        });
      }
    } else {
      setLoading(false);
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
        location: latitude
          ? {
              type: 'Point',
              coordinates: [latitude, longitude],
            }
          : null,
        file: file,
      });
    }
  };
  const callSegmentForPhoto = (actionName: string) => {
    if (title) {
      analytics.track(actionName, {
        title: title,
      });
      Segment?.cio?.track(loggedInUserId,{name: actionName, data:{
        title: title,
      }});
    }
  };

  const handlePress = async (treeIdIs) => {
    let finalDate = null;
    let d = new Date();
    const orignalDate = moment(d).format('YYYY-MM-DD');
    let substr = orignalDate.substring(0, 10);
    let date = substr.split(':').join('-');
    finalDate = date;
    callSegmentForPhoto('action item - verification photo upload started');
    const SelectedUserActionItem = userActionList.find(
      (item) => item?.actionItem?.id === stepData.id
    );
    if (treeIdIs) {
      await updatePicture({
        variables: { objectPicture: file, objectId: treeIdIs },
      }).then(async (res) => {
        await AsyncStorage.removeItem('TREE_ID');
      });
    }
    if (
      userLiesData?.actionItems?.nodes?.length > 0 ||
      userLiesHomeData?.userSettings?.nodes?.length > 0
    ) {
      await completeUserActionForNumeric({
        variables: {
          userActionItemId: SelectedUserActionItem?.id,
          image: file,
          numeric: 1,
          DateTime: finalDate,
          location: {
            type: 'Point',
            coordinates: [latitude, longitude],
          },
        },
        refetchQueries: [
          ACTION_DETAILS,
          GET_PROGRAM_OBJECT_CARE_ACTIONS,
          GET_PROGRAM_TRACK_ACTIONS,
          INCOMPLETE_USER_ACTIONS,
        ],
      }).then((response) => {
        AnalyticsPhotoValidation('photo validation', userActionId);
        setLoading(false);
        callSegmentForPhoto('action item - verification photo upload completed');
        navigation.navigate('PhotoUploadSuccessScreen', { id: actionId, res: response });
      });
    } else {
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
        location: latitude
          ? {
              type: 'Point',
              coordinates: [latitude, longitude],
            }
          : null,
        file: file,
      });
    }
  };

  const AnalyticsPhotoValidation = (actionName: string, userActionIdIs: any) => {
    analytics.track(actionName, {
      validationDetail: locationFrom,
      actionTitle: stepData?.action?.localeStrings?.title,
      actionItemDescription: stepData?.name,
      actionItemType: stepData?.itemType?.name,
      validationStatus: 1,
      userActionId: userActionIdIs,
    });
    Segment?.cio?.track(loggedInUserId,{name: actionName, data:{
      validationDetail: locationFrom,
      actionTitle: stepData?.localeStrings?.title,
      actionItemDescription: stepData?.name,
      actionItemType: stepData?.itemType?.name,
      validationStatus: 1,
      userActionId: userActionIdIs,
    }});
  };

  const handleBack = () => {
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.resubmitContainer}>
      <ScrollView style={styles.resubmitScroll}>
        <TouchableOpacity onPress={handleBack}>
          <BackIcon style={styles.resubmitBackIcon} />
        </TouchableOpacity>
        <Text style={styles.resubmitTitle}>
          {LanguageTranslation('ACTION_LOCATION_NEEDED', language[0])}
        </Text>
        <Text style={styles.resubmitDes}>
          {LanguageTranslation('ACTION_LOCATION_NEEDED_INFO_1', language[0])}
        </Text>
        <Image
          resizeMode="contain"
          style={styles.actionNeededImg}
          source={require('../../assets/images/actionLocationNeeded.png')}
        />
        <Text style={styles.actionNeededDes2}>
          {LanguageTranslation('ACTION_LOCATION_NEEDED_INFO_2', language[0])}
        </Text>
        {loading ? (
          <LoadingButton containerStyle={styles.actionNeededBtn} />
        ) : (
          <Button
            labelStyle={styles.resubmitBtnText}
            label={LanguageTranslation('ACTION_LOCATION_NEEDED_YES_CTA', language[0])}
            style={styles.actionNeededBtn}
            onPress={getLocation}
          />
        )}
        <>
          {loading ? (
            <View style={styles.resubmitValidationBtn}>
              <Text style={styles.resubmitValidationBtnText}>
                {LanguageTranslation('ACTION_LOCATION_NEEDED_NO_CTA', language[0])}
              </Text>
            </View>
          ) : (
            <TouchableOpacity style={styles.resubmitValidationBtn} onPress={goToResubmitScreen}>
              <Text style={styles.resubmitValidationBtnText}>
                {LanguageTranslation('ACTION_LOCATION_NEEDED_NO_CTA', language[0])}
              </Text>
            </TouchableOpacity>
          )}
        </>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ActionLocationNeededScreen;
