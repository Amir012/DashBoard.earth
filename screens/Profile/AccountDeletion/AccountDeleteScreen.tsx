import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import BackBold from 'assets/svg/BackBold.svg';
import { styles } from './styles';
import { LanguageTranslation } from 'utils/LanguageData';
import { useRecoilState, useRecoilValue } from 'recoil';
import { LanguageData, UserInfo } from 'services/state';
import Input from 'components/Input';
import { TextInput } from 'react-native-paper';
import Colors from 'constants/Colors';
import Button from 'components/Button';
import { termsURI } from 'services/links';

const AccountDeletionScreen: React.FC = ({ navigation, route }) => {
  const data = useRecoilValue(UserInfo);
  const email = data?.getCurrentUser?.emailsByOwnerId?.nodes[0]?.email;
  const language = useRecoilState(LanguageData);

  const handleBack = () => {
    navigation.goBack();
  };

  const handleSubmit = () => {
    navigation.navigate('DeleteQueryScreen');
  };
  const handleTermsLinkPress = () => {
    navigation.navigate('WebView', { uri: termsURI });
  };
  return (
    <View style={styles.main}>
      <TouchableOpacity style={styles.backBtn} onPress={handleBack}>
        <BackBold width={18} />
      </TouchableOpacity>
      <Text style={styles.title}>{LanguageTranslation('Settings', language[0])}</Text>
      <Input
        right={<TextInput.Icon name={'email'} color={Colors.iconGray} />}
        label={LanguageTranslation('EMAIL', language[0])}
        inputStyle={styles.input}
        colorProp={Colors.primaryGround900}
        value={email}
        editable={false}
      />
      <Button
        style={styles.btn}
        onPress={handleSubmit}
        label={LanguageTranslation('DELETE_ACCOUNT', language[0])}
      />
      <TouchableOpacity style={styles.termBtn} onPress={handleTermsLinkPress}>
        <Text style={styles.termText}>{LanguageTranslation('T&C', language[0])}</Text>
      </TouchableOpacity>
    </View>
  );
};
export default AccountDeletionScreen;
