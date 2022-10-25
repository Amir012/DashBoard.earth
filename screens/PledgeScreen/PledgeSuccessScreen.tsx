import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { styles } from './styles';
import Button from 'components/Button';
import { LanguageTranslation } from 'utils/LanguageData';
import { useRecoilValue } from 'recoil';
import { LanguageData } from 'services/state';

const PledgeSuccessScreen = ({ route, navigation }) => {
  const { stepData, url, data } = route?.params;
  const language = useRecoilValue(LanguageData);

  const handlePledgeComplete = () => {
    navigation.pop();
    navigation.pop();
  };
  const handlePledgeScreen = () => {
    navigation.navigate('PledgeShareScreen', {
      stepData,
      data,
      url,
    });
  };

  return (
    <View style={styles.pledgeSuccessMain}>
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
        onPress={handlePledgeScreen}
        label={LanguageTranslation('PLEDGE_SHARE_BUTTON', language)}
        style={styles.pledgeBtn}
      />
      <TouchableOpacity
        onPress={handlePledgeComplete}
        style={styles.pledgeSkipBtn}
      >
        <Text style={styles.pledgeSkipBtnText}>
          {LanguageTranslation('SKIP_SHARE_BUTTON', language)}
        </Text>
      </TouchableOpacity>
    </View>
  );
};
export default PledgeSuccessScreen;
