import Colors from 'constants/Colors';
import Typography from 'constants/Typography';
import React from 'react';
import { View, Text, Image, ScrollView } from 'react-native';
import Button from 'components/Button';
import { LanguageTranslation } from 'utils/LanguageData';
import { styles } from './styles';
import { useRecoilState, useRecoilValue } from 'recoil';
import { FromYouTab, LanguageData } from 'services/state';

interface Props {
  route: any;
  navigation: any;
}

const DefaultCongratsScreen: React.FC<Props> = ({ route, navigation }) => {
  const { trackId } = route?.params;
  const fromYouTab = useRecoilValue(FromYouTab);
  const language = useRecoilState(LanguageData);
  const handleSubmit = () => {
    if (fromYouTab) {
      navigation.goBack();
    } else {
      navigation.navigate('ProgramsDetail', { trackId });
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: Colors.boldBlue }}>
      <ScrollView style={styles.congratsMain} showsVerticalScrollIndicator={false}>
        <Text style={[styles.congratsHeaderTitle, Typography.Headinglarge]}>
          {LanguageTranslation('ACTION_COMPLETION_TITLE', language[0])}
        </Text>
        <Text style={[styles.congratsDescription, Typography.HeadingSmall]}>
          {LanguageTranslation('ACTION_COMPLETION_SUBTITLE', language[0])}
        </Text>
        <Image
          style={styles.congratsImage}
          resizeMode="cover"
          source={require('../../assets/images/PlantWatering1.5.png')}
        />
        <Button
          style={styles.congratsBtn}
          label={LanguageTranslation('ACTION_COMPLETION_BUTTON', language[0])}
          onPress={handleSubmit}
        />
      </ScrollView>
    </View>
  );
};
export default DefaultCongratsScreen;
