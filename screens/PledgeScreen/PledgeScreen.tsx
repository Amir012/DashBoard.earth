import React, { useState } from 'react';
import { View, Text, SafeAreaView, ScrollView, TouchableOpacity, Image } from 'react-native';
import { styles } from './styles';
import BackBold from 'assets/svg/BackBold.svg';
import { default as ProgressImage } from 'react-native-image-progress';
import Colors from 'constants/Colors';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import {
  GET_PROGRAM_DISCOVERY_TRACKS,
  GET_PROGRAM_OBJECT_CARE_ACTIONS,
  GET_PROGRAM_TRACK_ACTIONS,
} from 'modules/Program';
import { Checkbox } from 'react-native-paper';
import Button from 'components/Button';
import { ActivityIndicator } from 'react-native-paper';
import LoadingButton from 'components/LoadinButton';
import { useMutation } from '@apollo/client';
import {
  COMPLETE_ACTION,
  COMPLETE_USER_ACTION,
  ACTION_DETAILS,
  INCOMPLETE_USER_ACTIONS,
} from 'modules/Actions';
import { CURRENT_USER_DATA_AND_TREES } from 'modules/Auth';
import { useRecoilValue } from 'recoil';
import { LoggedInUserId } from 'services/state';

const PledgeScreen = ({ route, navigation }) => {
  const { stepData, data, userActionId } = route?.params;
  const [completeUserAction] = useMutation(COMPLETE_USER_ACTION);
  const [complete] = useMutation(COMPLETE_ACTION);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const [checked, setChecked] = React.useState(false);
  const [loading, setLoading] = useState(false);

  const completeMutation = async () => {
    setLoading(true);
    const SelectedUserActionItem = data?.userAction?.userActionItems?.nodes.find(
      (item) => item?.actionItem?.id === stepData.id
    );
    await completeUserAction({
      variables: { userActionItemId: SelectedUserActionItem?.id },
      refetchQueries: [GET_PROGRAM_TRACK_ACTIONS, GET_PROGRAM_OBJECT_CARE_ACTIONS],
    });
    await complete({
      variables: { userId: loggedInUserId, userActionId },
      refetchQueries: [
        GET_PROGRAM_TRACK_ACTIONS,
        ACTION_DETAILS,
        GET_PROGRAM_DISCOVERY_TRACKS,
        GET_PROGRAM_OBJECT_CARE_ACTIONS,
        INCOMPLETE_USER_ACTIONS,
        CURRENT_USER_DATA_AND_TREES,
      ],
    });
    navigation.navigate('PledgeSuccessScreen', { stepData, data, userActionId });
    setLoading(false);
  };
  const handleBack = () => {
    navigation.goBack();
  };
  return (
    <SafeAreaView style={styles.pledgeMain}>
      <ScrollView style={styles.pledgeScroll} showsVerticalScrollIndicator={false}>
        <View style={styles.headerView}>
          <TouchableOpacity onPress={handleBack}>
            <BackBold width={18} color={Colors.touchResponsiveItems} />
          </TouchableOpacity>
          {/* <View style={styles.headerRowView}>
            <TouchableOpacity>
              <MaterialCommunityIcons
                name="bookmark-plus-outline"
                size={24}
                color={Colors.mainlyGreen}
              />
            </TouchableOpacity>
            <TouchableOpacity style={{ marginLeft: 13 }}>
              <MaterialCommunityIcons name="share-circle" size={24} color={Colors.techNotes} />
            </TouchableOpacity>
          </View> */}
        </View>
        <Text style={styles.pledgeTitle}>{stepData?.localeStrings?.callToAction}</Text>
        <ProgressImage
          renderIndicator={() => <ActivityIndicator color={Colors.black} />}
          style={styles.pledgeImg}
          source={{ uri: stepData?.image?.url }}
        />
        <Text style={styles.pledgeHeading}>{stepData?.localeStrings?.description}</Text>
        <View style={styles.pledgeContainer}>
          <Checkbox.Android
            onPress={() => setChecked(!checked)}
            status={checked ? 'checked' : 'unchecked'}
          />
          <Text style={styles.pledgeDes}>{stepData?.localeStrings?.richDescription}</Text>
        </View>
      </ScrollView>
      {loading ? (
        <LoadingButton containerStyle={styles.pledgeBtn} />
      ) : (
        <Button
          disabled={checked === true ? false : true}
          label={stepData?.localeStrings?.completedButtonText}
          onPress={completeMutation}
          style={styles.pledgeBtn}
        />
      )}
    </SafeAreaView>
  );
};
export default PledgeScreen;
