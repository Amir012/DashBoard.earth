import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { useRecoilValue } from 'recoil';
import { LanguageData } from 'services/state';
import { LanguageTranslation } from 'utils/LanguageData';
import { styles } from './styles';

interface Props {
  navigation: any
}

const CustomForgotButton: React.FC<Props> = ({ navigation }) => {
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
