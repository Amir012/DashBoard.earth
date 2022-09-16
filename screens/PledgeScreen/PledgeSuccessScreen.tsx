import React from 'react';
import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { styles } from './styles';
import BackBold from 'assets/svg/BackBold.svg';
import Colors from 'constants/Colors';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Button from 'components/Button';
import { LanguageTranslation } from 'utils/LanguageData';
import { useRecoilValue } from 'recoil';
import { LanguageData } from 'services/state';

const PledgeSuccessScreen = ({ route, navigation }) => {
  const { stepData } = route?.params;
  const language = useRecoilValue(LanguageData);

  const handlePledgeComplete = () => {
    navigation.pop();
    navigation.pop();
  };

  return (
    <SafeAreaView style={styles.pledgeSuccessMain}>
      <ScrollView
        style={styles.pledgeSuccessScroll}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.pledgeTitle}>
          {LanguageTranslation('PLEDGE_CONFIRMATION_HEADER', language)}
        </Text>
        <Image
          resizeMode='contain'
          style={styles.pledgeSuccessImg}
          source={require('../../assets/images/raiseHand.png')}
        />
        <Text style={styles.thankyouText}>
          {stepData?.localeStrings?.richCompletionConfirmation}
        </Text>
      </ScrollView>
      <Button
        onPress={handlePledgeComplete}
        label={LanguageTranslation('NEXT', language)}
        style={styles.pledgeBtn}
      />
    </SafeAreaView>
  );
};
export default PledgeSuccessScreen;
