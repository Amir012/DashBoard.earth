import React from 'react';
import { Text, View, Image } from 'react-native';
import { styles } from './styles';
import { LanguageTranslation } from 'utils/LanguageData';
import { useRecoilState } from 'recoil';
import { LanguageData } from 'services/state';

interface Props {
  onPress?: any
}

const NoProgramCard: React.FC<Props> = ({ onPress }) => {
  const language = useRecoilState(LanguageData);
  return (
    <View>
      <Image
        style={styles.noProgramImage}
        resizeMode="contain"
        source={require('../../../assets/images/collaboration.png')}
      />
      <Text style={styles.noProgramTitle}>
        {LanguageTranslation('YOU_SCREEN_NO_PROGRAMS_TEXT', language[0])}
      </Text>
    </View>
  );
};
export default NoProgramCard;
