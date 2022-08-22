import React, { useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Colors from 'constants/Colors';
import { RouteProp } from '@react-navigation/native';
import { ParamList } from 'navigation/tabs/types';
import { StackNavigationProp } from '@react-navigation/stack';
import Markdown from 'react-native-markdown-renderer';
import ArrowDown from 'assets/svg/arrow-down-white.svg';
import Typography from 'constants/Typography';
import { LanguageTranslation } from 'utils/LanguageData';
import { useRecoilState } from 'recoil';
import { LanguageData } from 'services/state';

interface Props {
  route: RouteProp<ParamList, 'NiceJobModal'>;
  navigation: StackNavigationProp<ParamList, 'NiceJobModal'>;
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
    <View style={styles.container}>
      <Text style={[styles.impact, Typography.HeadingMedium]}>
        {LanguageTranslation('IMPACT', language[0])}
      </Text>
      <View style={styles.containerRadius}>
        <View style={styles.arrowDown}>
          <Text style={[styles.title, Typography.Label]}>Details</Text>
          <TouchableOpacity style={styles.maybeLater} onPress={handleGetStarted}>
            <ArrowDown />
          </TouchableOpacity>
        </View>
        <Markdown style={mdStyles}>{Data?.localeStrings?.richDescription ?? 'undefined'}</Markdown>
      </View>
    </View>
  );
};

const mdStyles = StyleSheet.create({
  heading2: {
    ...Typography.HeadingSmall,
    textTransform: 'uppercase',
    color: Colors.white,
    letterSpacing: 0.5,
    marginBottom: 0,
    paddingHorizontal: 15,
  },
  checkbox: {
    paddingBottom: 20,
    paddingHorizontal: 30,
  },
  heading3: {
    fontSize: 13,
    fontWeight: 'bold',
    color: Colors.waterGreen,
    letterSpacing: 0.5,
    marginBottom: 0,
    paddingHorizontal: 15,
  },
  list_item: {
    color: 'white',
  },
  text: {
    ...Typography.Bodyregular,
    color: Colors.white,
    marginBottom: 0, // DO NOT CHANGE THIS, it breaks the design
  },
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.warmNeutralGround,
  },
  containerRadius: {
    padding: 26,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    flex: 1,
    backgroundColor: Colors.boldGreenGround,
  },
  title: {
    color: Colors.white,
    textAlign: 'center',
    width: '85%',
    paddingLeft: 40,
    textTransform: 'uppercase',
  },
  impact: {
    color: Colors.mainlyGreen,
    paddingLeft: 26,
    marginTop: 50,
    marginBottom: 20,
  },
  maybeLater: {
    alignSelf: 'center',
    paddingHorizontal: 15,
  },
  arrowDown: {
    flexDirection: 'row',
    marginBottom: 10,
    justifyContent: 'space-between',
  },
});

export default NiceJobModal;
