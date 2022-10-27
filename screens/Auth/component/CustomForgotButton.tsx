import React from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import { useRecoilValue } from 'recoil';
import { LanguageData } from 'services/state';
import { LanguageTranslation } from 'utils/LanguageData';
import { styles } from './styles';

const CustomForgotButton = ({ navigation }) => {
  const language = useRecoilValue(LanguageData);
  return (
    <TouchableOpacity
      onPress={() => navigation.navigate('ForgotPassword')}
      style={styles.ForgotLink}
    >
      <Text style={styles.underline}>
        {LanguageTranslation('Forgot_password', language)}
      </Text>
    </TouchableOpacity>
  );
};
export default CustomForgotButton;
