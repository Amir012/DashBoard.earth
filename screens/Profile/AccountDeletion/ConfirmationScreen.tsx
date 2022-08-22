import React from 'react';
import { View, Text, ScrollView, Image } from 'react-native';
import { styles } from './styles';
import { LanguageTranslation } from 'utils/LanguageData';
import { useRecoilState } from 'recoil';
import { LanguageData } from 'services/state';
import Button from 'components/Button';

const DeleteConfirmationScreen: React.FC = ({ navigation }) => {
  const language = useRecoilState(LanguageData);

  const handleSubmit = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'GetStarted' }],
    });
  };

  return (
    <View style={styles.confirmationMain}>
      <ScrollView style={styles.confirmationScroll}>
        <Text style={styles.confirmationTitle}>
          {LanguageTranslation('COME_BACK_SOON', language[0])}
        </Text>
        <Text style={styles.confirmationDes}>
          {LanguageTranslation('COME_BACK_SOON_SUBTITLE', language[0])}
        </Text>
        <Image
          resizeMode="cover"
          style={styles.img}
          source={require('../../../assets/images/confirmation.png')}
        />
        <Button
          style={styles.confirmationBtn}
          onPress={handleSubmit}
          label={LanguageTranslation('COME_BACK_SOON_BUTTON', language[0])}
        />
      </ScrollView>
    </View>
  );
};
export default DeleteConfirmationScreen;
