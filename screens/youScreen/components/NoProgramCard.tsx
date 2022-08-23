import React from 'react';
import { Text, View, Image } from 'react-native';
import { styles } from './styles';
import { LanguageTranslation } from 'utils/LanguageData';
import { useRecoilState } from 'recoil';
import { LanguageData } from 'services/state';
import Button from 'components/Button';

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
      {/* <Button
        onPress={onPress}
        style={styles.noProgramBtn}
        label={LanguageTranslation('BROWSE_PROGRAMS', language[0])}
      /> */}
    </View>
  );
};
export default NoProgramCard;
