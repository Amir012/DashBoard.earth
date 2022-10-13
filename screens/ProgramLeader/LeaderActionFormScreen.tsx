import React, { useState } from 'react';
import {
  ScrollView,
  Image,
  View,
  TouchableOpacity,
  Text,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Typography from 'constants/Typography';
import Approve from 'assets/svg/approve.svg';
import ApproveShort from 'assets/svg/shortApprove.svg';
import Reject from 'assets/svg/reject.svg';
import RejectShort from 'assets/svg/rejectShort.svg';
import { LanguageTranslation } from 'utils/LanguageData';
import { useRecoilState } from 'recoil';
import { LanguageData } from 'services/state';
import { ActivityIndicator } from 'react-native-paper';
import { useMutation, useQuery } from '@apollo/client';
import {
  APPROVE_LOCALE_ACTION,
  GET_NEED_TO_VERIFY_ACTIONS,
  GET_PROGRAM_ACTION_IN_PROGRESS,
  GET_PROGRAM_MEMBERS,
  GET_PROGRAM_TRACK_ACTIONS,
  REJECT_LOCALE_ACTION,
} from 'modules/Program';
import { styles } from './styles';
import { analytics } from 'services/analytics';
import { CURRENT_USER_DATA } from 'modules/Auth';
import { useSegment } from 'hooks/useSegment';
import Colors from 'constants/Colors';
import Button from 'components/Button';
import Input from 'components/Input';

const LeaderActionFormScreen: React.FC<Props> = ({ navigation, route }) => {
  const [btnView, setBtnView] = useState('');
  const language = useRecoilState(LanguageData);
  const [email, setEmail] = useState('');

  const handleNavigation = async (status: string) => {
    if (status === 'Success') {
      setBtnView('Approve');
    } else {
      setBtnView('Reject');
    }
  };
  return (
    <View style={styles.leaderContainer}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View
          style={{
            height: 40,
            backgroundColor: Colors.newGroundGreen,
            width: '100%',
          }}
        />
        <Image
          source={require('../../assets/images/leaderHeader.png')}
          style={styles.leaderbackImg}
        />
        <View style={styles.leaderActionRowView}>
          <TouchableOpacity
            style={{ alignSelf: 'flex-start' }}
            onPress={() => navigation.goBack()}
          >
            <Ionicons
              name='chevron-back-outline'
              size={30}
              color={Colors.warmNaturalType}
            />
          </TouchableOpacity>
          <Text style={styles.leaderResidentText}>{'Resident Name'}</Text>
        </View>
        <View
          style={{
            flex: 1,
            justifyContent: 'space-between',
          }}
        >
          <ScrollView
            style={{ flexGrow: 1, marginTop: 7 }}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps='handled'
            bounces={false}
          >
            <Text style={styles.leaderTitleOne}>{'Plant a Tree'}</Text>
            <Text style={styles.leaderSubTitleOne}>
              {
                'Verify item submission intructionsLorem ipsum dolor sit amet, consectetuer adipiscing elit. Donec odio. Quisque volutpat.'
              }
            </Text>
            <Input
              label={LanguageTranslation('EMAIL', language[0])}
              inputStyle={styles.input}
              value={email}
              onChangeText={setEmail}
              autoFocus
            />
          </ScrollView>
          <View>
            {btnView === 'Approve' ? (
              <View style={styles.leaderApproveView}>
                <View style={styles.leaderApproveRowView}>
                  <ApproveShort />
                  <Text style={styles.leaderApproveHeading}>
                    {'Item has been approved by [Name Name]'}
                  </Text>
                </View>
                <Button label='Next Item' style={styles.leaderApproveBtn} />
                <TouchableOpacity
                  style={{ alignSelf: 'center' }}
                  onPress={() => setBtnView('')}
                >
                  <Text style={styles.leaderApproveReturnBtn}>
                    {'< Return to action page'}
                  </Text>
                </TouchableOpacity>
              </View>
            ) : btnView === 'Reject' ? (
              <View style={styles.leaderApproveView}>
                <View style={styles.leaderApproveRowView}>
                  <RejectShort />
                  <Text style={styles.leaderApproveHeading}>
                    {'Item has been Rejected by [Name Name]'}
                  </Text>
                </View>
                <Button label='Next Item' style={styles.leaderApproveBtn} />
                <TouchableOpacity
                  style={{ alignSelf: 'center' }}
                  onPress={() => setBtnView('')}
                >
                  <Text style={styles.leaderApproveReturnBtn}>
                    {'< Return to action page'}
                  </Text>
                </TouchableOpacity>
              </View>
            ) : (
              <View style={styles.leaderButtonView}>
                <View
                  style={{
                    width: '50%',
                    alignSelf: 'center',
                  }}
                >
                  <TouchableOpacity
                    style={{ alignSelf: 'flex-start' }}
                    onPress={() => handleNavigation('Success')}
                  >
                    <View style={{ alignSelf: 'center' }}>
                      <Approve />
                    </View>
                    <Text style={[styles.leaderBtnText, Typography.BodyText]}>
                      {LanguageTranslation('APPROVE', language[0])}
                    </Text>
                  </TouchableOpacity>
                </View>
                <View
                  style={{
                    width: '50%',
                    alignSelf: 'center',
                  }}
                >
                  <TouchableOpacity
                    style={{ alignSelf: 'flex-end' }}
                    onPress={() => handleNavigation('Reject')}
                  >
                    <View style={{ alignSelf: 'center' }}>
                      <Reject />
                    </View>
                    <Text style={[styles.leaderBtnText, Typography.BodyText]}>
                      {LanguageTranslation('REJECT', language[0])}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          </View>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
};
export default LeaderActionFormScreen;
