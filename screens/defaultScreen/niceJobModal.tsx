import React, { useCallback } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Markdown from 'react-native-markdown-renderer';
import ArrowDown from 'assets/svg/arrow-down-white.svg';
import { LanguageTranslation } from 'utils/LanguageData';
import { useRecoilState } from 'recoil';
import { LanguageData } from 'services/state';
import { NiceJobModalMdStyle, styles } from './styles';

interface Props {
  route: any;
  navigation: any;
}

const NiceJobModal: React.FC<Props> = ({ navigation, route }) => {
  const language = useRecoilState(LanguageData);
  let Data;
  if (route?.params) {
    Data = route?.params?.Data;
  }
  const handleGetStarted = useCallback(() => {
    navigation.goBack();
  }, []);

  return (
    <View style={styles.niceJobModalContainer}>
      <Text style={styles.niceJobModalImpact}>
        {LanguageTranslation('IMPACT', language[0])}
      </Text>
      <View style={styles.niceJobModalContainerRadius}>
        <View style={styles.niceJobModalArrowDown}>
          <Text style={styles.niceJobModalTitle}>Details</Text>
          <TouchableOpacity style={styles.niceJobModalMaybeLater} onPress={handleGetStarted}>
            <ArrowDown />
          </TouchableOpacity>
        </View>
        <Markdown style={NiceJobModalMdStyle}>{Data?.localeStrings?.richDescription ?? 'undefined'}</Markdown>
      </View>
    </View>
  );
};

export default NiceJobModal;
