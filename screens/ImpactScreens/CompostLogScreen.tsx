import React, { useState } from 'react';
import { ScrollView, TouchableOpacity, KeyboardAvoidingView, View, Text, Platform } from 'react-native';
import { Center } from 'native-base';
import { styles } from './styles';
import BackBold from 'assets/svg/BackBold.svg';
import { default as ProgressImage } from 'react-native-image-progress';
import Input from 'components/Input';
import Button from 'components/Button';
import Screen from 'components/Screen';
import { ActivityIndicator, TextInput } from 'react-native-paper';
import Colors from 'constants/Colors';
import { LanguageTranslation } from 'utils/LanguageData';
import { useRecoilState, useRecoilValue, useSetRecoilState } from 'recoil';
import Modal from 'react-native-modal';
import LoadingButton from 'components/LoadinButton';
import { AntDesign } from '@expo/vector-icons';
import { UPDATE_USER_ACTION_OBJECT } from 'modules/Objects';
import { COMPLETED_USER_ACTION } from 'modules/Auth';
import { useMutation, useQuery } from '@apollo/client';
import {
  ImpactValue,
  LanguageData,
  LoggedInUserId,
  ObjectTypeData,
  TrackId,
  TrackTypeData,
} from 'services/state';
import {
  GET_PROGRAM_OBJECT_CARE_ACTIONS,
  GET_PROGRAM_TRACK_ACTIONS,
} from 'modules/Program';
import {
  ACTION_DETAILS,
  COMPLETE_ACTION,
  COMPLETE_USER_ACTION_FOR_COMPOST,
  COMPLETE_USER_ACTION_FOR_COMPOST_WITHOUT_OBJECT,
  INCOMPLETE_USER_ACTIONS,
} from 'modules/Actions';
import { actionItemAnalytics } from 'screens/ActionScreen/components/ActionsRefactorFunctions';

interface Props {
  navigation: any;
  route: any
}

const CompostLogScreen: React.FC<Props> = ({ navigation, route }) => {
  const setImpactValue = useSetRecoilState(ImpactValue);
  const [visible, setVisible] = useState(false);
  const [enableButton, setEnableButton] = useState(false);
  const language = useRecoilState(LanguageData);
  const [loading, setLoading] = useState(false);
  const { userActionId, stepData, data, impact, navigateToYou, ownerId } = route?.params;
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const trackTypeData = useRecoilValue<any>(TrackTypeData);
  const trackId = useRecoilValue(TrackId);
  const objectTypeData = useRecoilValue<any>(ObjectTypeData);
  const [ObjectsData, setObjectsData] = useState<any>();
  const [object, setObject] = useState<any>('');
  const ObjectType = data?.action?.objectType?.name;
  const [complete] = useMutation(COMPLETE_ACTION);
  const [completeUserAction] = useMutation(COMPLETE_USER_ACTION_FOR_COMPOST, {});
  const [completeUserActionWithoutObject] = useMutation(
    COMPLETE_USER_ACTION_FOR_COMPOST_WITHOUT_OBJECT,
    {}
  );
  const [UpdateUserAction] = useMutation(UPDATE_USER_ACTION_OBJECT, {});
  const [compostAmount, setCompostAmount] = useState(null);
  const { data: TreesData } = useQuery(GET_PROGRAM_OBJECT_CARE_ACTIONS, {
    variables: { trackId, userId: loggedInUserId, typeId: trackTypeData?.id, ownerId },
    fetchPolicy: 'network-only',
  });

  React.useEffect(() => {
    if (TreesData?.track.objects?.nodes?.length > 0 && objectTypeData?.length > 0) {
      let ObjectData: any = [];
      const objectType = ObjectType;
      if (ObjectType !== undefined) {
        objectTypeData?.map((item: any) => {
          TreesData?.track.objects?.nodes.map(
            (val: any) => {
              if (val?.type?.name === item?.name && objectType === val?.type?.name) {
                ObjectData.push({ ...val, objectType: item?.name });
              }
            }
          );
        });
      } else {
        ObjectData = null;
      }
      if (ObjectData?.length > 1) {
        setEnableButton(true);
      }
      setObjectsData(ObjectData);
    }
  }, [TreesData]);
  const handleNavigation = () => {
    navigation.navigate('CompostMoreInfo', { stepData });
  };

  const handleGetStarted = async () => {
    setImpactValue(compostAmount);
    if (compostAmount) {
      const SelectedUserActionItem = data?.userAction?.userActionItems?.nodes.find(
        (item: any) => item?.actionItem?.id === stepData.id
      );
      setLoading(true);
      if (ObjectsData?.length > 0) {
        actionItemAnalytics("action_item_completed",loggedInUserId, data?.track,data?.action, stepData);
        await completeUserAction({
          variables: {
            userActionItemId: SelectedUserActionItem?.id,
            compostAmount,
            objectId:
              ObjectsData?.length === 1 ? ObjectsData[0]?.id : object?.id,
          },
          refetchQueries: [GET_PROGRAM_TRACK_ACTIONS, COMPLETED_USER_ACTION],
        });
        await UpdateUserAction({
          variables: {
            userActionId: userActionId[0]?.id || userActionId,
            objectId:
              ObjectsData?.length === 1 ? ObjectsData[0]?.id : object?.id,
          },
          refetchQueries: [
            GET_PROGRAM_TRACK_ACTIONS,
            COMPLETED_USER_ACTION
          ]
        });
        await complete({
          variables: { userId: loggedInUserId, userActionId: userActionId[0]?.id || userActionId },
          refetchQueries: [
            GET_PROGRAM_TRACK_ACTIONS,
            ACTION_DETAILS,
            COMPLETED_USER_ACTION,
            GET_PROGRAM_OBJECT_CARE_ACTIONS,
            INCOMPLETE_USER_ACTIONS,
          ],
        });
      } else {
        actionItemAnalytics("action_item_completed",loggedInUserId, data?.track,data?.action, stepData);
        await completeUserActionWithoutObject({
          variables: {
            userActionItemId: SelectedUserActionItem?.id,
            compostAmount,
          },
          refetchQueries: [GET_PROGRAM_TRACK_ACTIONS, COMPLETED_USER_ACTION],
        });
        await complete({
          variables: { userId: loggedInUserId, userActionId: userActionId[0]?.id || userActionId },
          refetchQueries: [
            GET_PROGRAM_TRACK_ACTIONS,
            ACTION_DETAILS,
            GET_PROGRAM_OBJECT_CARE_ACTIONS,
            INCOMPLETE_USER_ACTIONS,
            COMPLETED_USER_ACTION,
          ],
        });
      }
      navigation.pop();
      navigation.replace('NiceJob', {
        impact: impact,
        navigateToYou,
        trackId: trackId,
      });
      setLoading(false);
    }
  };

  const selectObject = (item: any) => () => {
    setObject(item);
    setEnableButton(false);
    setVisible(false);
  };

  const handleBackNavigation = () => {
    navigation.goBack();
  };

  const setOnchangeText = (text: any) => {
    const re = /^[0-9\b]+$/
    if (text === '' || re.test(text)) {
      setCompostAmount(text);
    }
  }

  const getButtonStatus = () => {
    if (!compostAmount) {
      return true
    } else if (enableButton) {
      return true
    }
    return false
  }

  return (
    <Screen style={{ paddingTop: 35, }}>
      <View style={styles.compostMain}>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <ScrollView style={styles.compostScroll} showsVerticalScrollIndicator={false}>
            <TouchableOpacity style={styles.compostBackButton} onPress={handleBackNavigation}>
              <BackBold width={18} />
            </TouchableOpacity>
            <Text style={styles.compostTitle}>
              {stepData?.localeStrings?.callToAction ?? `Log your compost`}
            </Text>
            <Text style={styles.compostDes}>
              {stepData?.localeStrings?.richDescription ??
                `Description text. Input the amount of material you composted this week to track the impact
            of your composting over time.`}
            </Text>
            <ProgressImage
              renderIndicator={() => <ActivityIndicator color={Colors.boldGreenGround} />}
              resizeMode="stretch"
              borderRadius={15}
              style={styles.compostImg}
              source={{ uri: stepData?.image?.url }}
            />
            <Input
              label={stepData?.localeStrings?.notificationText}
              keyboardType="decimal-pad"
              inputStyle={styles.compostInput}
              value={compostAmount}
              onChangeText={(text) => setOnchangeText(text)}
              autoFocus
              autoCapitalize="none"
            />
            {ObjectsData?.length > 0 ? (
              <Input
                label={`Select ${ObjectType}`}
                onTouchStart={ObjectsData?.length === 1 ? null : () => setVisible(true)}
                inputStyle={styles.compostInputOne}
                right={
                  <TextInput.Icon
                    name={() => <AntDesign name="caretdown" color="#5F6368" size={12} />}
                    onPress={ObjectsData?.length === 1 ? null : () => setVisible(true)}
                  />
                }
                value={
                  ObjectsData?.length === 1 ? ObjectsData[0]?.name : object?.name
                }
                placeholder={object?.name}
                placeholderTextColor={Colors.black}
                editable={false}
              />
            ) : null}
            <Modal
              onBackdropPress={() => setVisible(false)}
              isVisible={visible}
              onDismiss={() => setVisible(false)}
            >
              <View style={styles.modal}>
                <Center>
                  {ObjectsData ? (
                    ObjectsData?.map((item: any) => (
                      <>
                        <TouchableOpacity style={styles.buttonSelection} onPress={selectObject(item)}>
                          <Text style={styles.children}>{item?.name}</Text>
                        </TouchableOpacity>
                        <View style={{ width: '100%', borderColor: '#212121', borderWidth: 0.5 }} />
                      </>
                    ))
                  ) : (
                    <ActivityIndicator color={Colors.warmNaturalType} />
                  )}
                </Center>
              </View>
            </Modal>
            <TouchableOpacity style={styles.compostMoreInfoBtn} onPress={handleNavigation}>
              <Text style={styles.compostMoreInfo}>
                {LanguageTranslation('more_info', language[0])}
              </Text>
            </TouchableOpacity>
            {loading ? (
              <LoadingButton containerStyle={styles.compostBtn} />
            ) : (
              <Button
                disabled={getButtonStatus()}
                onPress={handleGetStarted}
                style={styles.compostBtn}
                label={`${stepData?.localeStrings?.completedButtonText}` ?? 'SEE IMPACT'}
              />
            )}
          </ScrollView>
        </KeyboardAvoidingView>

      </View>
    </Screen>
  );
};
export default CompostLogScreen;
