import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import BackBold from 'assets/svg/BackBold.svg';
import { styles } from './styles';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LanguageTranslation } from 'utils/LanguageData';
import { useRecoilValue } from 'recoil';
import { LanguageData, UserInfo } from 'services/state';
import Input from 'components/Input';
import { TextInput } from 'react-native-paper';
import Colors from 'constants/Colors';
import Button from 'components/Button';
import { EsTermsURI, termsURI } from 'services/links';

interface Props {
  navigation: any
}

const AccountDeletionScreen: React.FC<Props> = ({ navigation }) => {
  const [defaultLanguage, setDefaultLanguage] = useState();
  const data = useRecoilValue<any>(UserInfo);
  const email = data?.getCurrentUser?.emailsByOwnerId?.nodes[0]?.email;
  const language = useRecoilValue(LanguageData);
  useEffect(() => {
    (async () => {
      let selectedLanguage: any = await AsyncStorage.getItem('Language');
      setDefaultLanguage(selectedLanguage);
    })();
  }, []);

  const handleBack = () => {
    navigation.goBack();
  };

  const handleSubmit = () => {
    navigation.navigate('DeleteQueryScreen');
  };
  const handleTermsLinkPress = () => {
    navigation.navigate('WebView', {
      uri: defaultLanguage == 'es-mx' ? EsTermsURI : termsURI,
    });
  };
  return (
    <View style={styles.main}>
      <TouchableOpacity style={styles.backBtn} onPress={handleBack}>
        <BackBold width={18} />
      </TouchableOpacity>
      <Text style={styles.title}>
        {LanguageTranslation('Settings', language)}
      </Text>
      <Input
        right={<TextInput.Icon name={'email'} color={Colors.iconGray} />}
        label={LanguageTranslation('EMAIL', language)}
        inputStyle={styles.input}
        colorProp={Colors.primaryGround900}
        value={email}
        editable={false}
      />
      <Button
        style={styles.btn}
        labelStyle={{ color: "#FFFF" }}
        onPress={handleSubmit}
        label={LanguageTranslation('DELETE_ACCOUNT', language)}
      />
      <TouchableOpacity style={styles.termBtn} onPress={handleTermsLinkPress}>
        <Text style={styles.termText}>
          {LanguageTranslation('T&C', language)}
        </Text>
      </TouchableOpacity>
    </View>
  );
};
export default AccountDeletionScreen;
