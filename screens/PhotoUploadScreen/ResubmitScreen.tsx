import React, { useEffect, useState } from 'react';
import { SafeAreaView, ScrollView, Image, Text, TouchableOpacity, View } from 'react-native';
import Button from 'components/Button';
import BackIcon from 'assets/svg/back.svg';
import { LanguageData, PhotoUploadParams, FromYouTab, LoggedInUserId } from 'services/state';
import { useRecoilState, useRecoilValue, useSetRecoilState } from 'recoil';
import { LanguageTranslation } from 'utils/LanguageData';
import { styles } from './styles';
import * as Location from 'expo-location';
import { useMutation } from '@apollo/client';
import { CreateObject, AddAttributes } from 'modules/Objects/mutations';
import { OBJECT_LIST } from 'modules/Objects';
import { CURRENT_USER_DATA_AND_TREES } from 'modules/Auth';
import { analytics } from 'services/analytics';
import {
  ACTION_DETAILS,
  INCOMPLETE_USER_ACTIONS,
  COMPLETE_USER_ACTION,
  COMPLETE_USER_ACTION_FOR_NUMERIC_VALUE,
} from '../../modules/Actions';
import { GET_PROGRAM_OBJECT_CARE_ACTIONS, GET_PROGRAM_TRACK_ACTIONS } from 'modules/Program';
import { useSegment } from 'hooks/useSegment';
import { UpdateObjectPicture } from '../../modules/Objects';
import AsyncStorage from '@react-native-async-storage/async-storage';
import moment from 'moment';
import LoadingButton from 'components/LoadinButton';

interface Props {}

const ResubmitScreen: React.FC<Props> = ({ route, navigation }) => {
  const paramValues = useRecoilValue(PhotoUploadParams);
  const photoUploadParam = useSetRecoilState(PhotoUploadParams);
  const {
    title,
    treeName,
    stepData,
    userActionList,
    selectedSpecies,
    actionId,
    trackId,
    objectType,
    userActionItemId,
  } = paramValues;
  const { file, location, imageNotlie, analyticsData } = route?.params;
  const fromYouTab = useRecoilValue(FromYouTab);
  const setFromYouTab = useSetRecoilState(FromYouTab);
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const { Segment } = useSegment();
  const [latitude, setLatitude] = useState(null);
  const [longitude, setLongitude] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    (async () => {
      let locationData = await Location.getCurrentPositionAsync({});
      setLatitude(locationData?.coords?.latitude);
      setLongitude(locationData?.coords?.longitude);
    })();
  }, []);

  const analyticsCall = (actionName) => {
    analytics.track(actionName, {
      validationDetail: analyticsData?.validationDetail,
      actionTitle: analyticsData?.actionTitle,
      actionItemDescription: analyticsData?.actionItemDescription,
      actionItemType: analyticsData?.actionItemType,
      validationStatus: 0,
      userActionId: analyticsData?.userActionId,
    });
    Segment?.cio?.track(loggedInUserId, {name:actionName, data:{
      validationDetail: analyticsData?.validationDetail,
      actionTitle: analyticsData?.actionTitle,
      actionItemDescription: analyticsData?.actionItemDescription,
      actionItemType: analyticsData?.actionItemType,
      validationStatus: 0,
      userActionId: analyticsData?.userActionId,
    }});
  };

  const [createTree] = useMutation(CreateObject, {
    refetchQueries: [{ query: OBJECT_LIST }],
  });
  const [addAtributes] = useMutation(AddAttributes, {
    refetchQueries: [{ query: OBJECT_LIST }],
  });
  const [updatePicture] = useMutation(UpdateObjectPicture);
  const [completeUserAction] = useMutation(COMPLETE_USER_ACTION);
  const [completeUserActionForNumeric] = useMutation(COMPLETE_USER_ACTION_FOR_NUMERIC_VALUE);

  const handleGetStarted = async () => {
    setLoading(true);
    let treeIdIs: any = null;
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
    analyticsCall('photo validation');
  };
  const callSegmentForPhoto = (actionName: string) => {
    if (title) {
      analytics.track(actionName, {
        title: title,
      });
      Segment?.cio?.track(loggedInUserId, {name:actionName, data:{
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
    let locationData = location && {
      type: 'Point',
      coordinates: [latitude, longitude],
    };
    if (imageNotlie || !latitude || location?.coordinates[0] === undefined) {
      if (latitude === null && location?.coordinates[0] === undefined) {
        locationData = null;
      }
    }

    await completeUserActionForNumeric({
      variables: {
        userActionItemId: SelectedUserActionItem?.id,
        image: file,
        numeric: 0,
        DateTime: finalDate,
        location: locationData,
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
        callSegmentForPhoto('action item - verification photo upload completed');
        if (fromYouTab) {
          setFromYouTab(false);
          navigation.navigate('TreeActionScreen', { id: actionId });
        } else {
          navigation.navigate('ActionScreen', { id: actionId });
        }
      })
      .catch((error) => {
        // navigation.navigate('ActionScreen', { id: actionId });
      });
  };

  const handleBack = () => {
    navigation.goBack();
  };
  const handleYes = () => {
    photoUploadParam(paramValues);
    navigation.replace('DetailPhotoUpload', { userLocationSetup: true });
  };

  return (
    <View style={styles.resubmitContainer}>
      <ScrollView style={styles.resubmitScroll}>
        <TouchableOpacity onPress={handleBack}>
          <BackIcon style={styles.resubmitBackIcon} />
        </TouchableOpacity>
        <Text style={styles.resubmitTitle}>
          {LanguageTranslation('PHOTO_PLEASE_RESUBMIT', language)}
        </Text>
        {stepData?.itemType?.slug === 'verification-photo-upload-home' ? (
          <Text style={styles.resubmitDes}>
            {LanguageTranslation('PHOTO_RESUBMIT_TEXT_HOME', language)}
          </Text>
        ) : (
          <Text style={styles.resubmitDes}>
            {LanguageTranslation('PHOTO_RESUBMIT_TEXT_EVENT', language)}
          </Text>
        )}
        <Image
          resizeMode="contain"
          style={styles.resubmitImg}
          source={require('../../assets/images/resubmitImg.png')}
        />
        {loading ? (
          <LoadingButton containerStyle={{ marginTop: 60 }} />
        ) : (
          <Button
            labelStyle={styles.resubmitBtnText}
            label={LanguageTranslation('PHOTO_RESUBMIT_BUTTON', language)}
            style={styles.resubmitBtn}
            onPress={handleYes}
          />
        )}
        {loading ? (
          <View style={styles.resubmitValidationBtn}>
            <Text style={styles.resubmitValidationBtnText}>
              Continue anyway
              {/* {LanguageTranslation('PHOTO_SUBMIT', language[0])} */}
            </Text>
          </View>
        ) : (
          <TouchableOpacity style={styles.resubmitValidationBtn} onPress={handleGetStarted}>
            <Text style={styles.resubmitValidationBtnText}>
              Continue anyway
              {/* {LanguageTranslation('PHOTO_SUBMIT', language[0])} */}
            </Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </View>
  );
};

export default ResubmitScreen;
