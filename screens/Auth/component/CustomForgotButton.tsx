import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { useRecoilValue } from 'recoil';
import { LanguageData } from 'services/state';
import { LanguageTranslation } from 'utils/LanguageData';
import { styles } from './styles';

interface Props {
  navigation: any;
  stylesCustom:any;
  text:any;
}

const CustomForgotButton: React.FC<Props> = ({ navigation,stylesCustom,text }) => {
  const language = useRecoilValue(LanguageData);
  return (
    <TouchableOpacity
      onPress={() => navigation.navigate('ForgotPassword')}
      style={stylesCustom===true?styles.ForgotLink_Compost:styles.ForgotLink}
    >
      <Text style={stylesCustom===true?styles.compost_underline:styles.underline}>
        {text?LanguageTranslation(text, language):LanguageTranslation("Forgot_password",LanguageData)}
      </Text>
    </TouchableOpacity>
  );
};
export default CustomForgotButton;
