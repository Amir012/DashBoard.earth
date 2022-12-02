import React from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { default as ProgressImage } from 'react-native-image-progress';
import { styles } from './styles';
import Cross from 'assets/svg/cross.svg';
import Markdown from 'react-native-markdown-renderer';
import { ActivityIndicator } from 'react-native-paper';
import Colors from 'constants/Colors';

interface Props {
  navigation: any;
  route: any
}

const CompostMoreInfo: React.FC<Props> = ({ navigation, route }) => {
  const { stepData } = route?.params
  const handleBack = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.compostMain}>
      <ScrollView style={styles.moreInfoScroll} scrollEnabled={false} showsVerticalScrollIndicator={false}>
        <TouchableOpacity style={styles.moreInfoCrossBtn} onPress={handleBack}>
          <Cross />
        </TouchableOpacity>
        <View style={{ marginHorizontal: 26 }}>
          <Markdown style={mdStyles}>{stepData?.localeStrings?.richCompletionConfirmation ?? 'undefined'}</Markdown>
        </View>
        <ProgressImage
          renderIndicator={() => <ActivityIndicator color={Colors.boldGreenGround} />}
          resizeMode="stretch"
          style={styles.moreInfoImg}
          source={{ uri: stepData?.media?.url }}
        />
      </ScrollView>
    </View>
  );
};
const mdStyles = StyleSheet.create({
  heading2: {
    fontSize: 15,
    fontWeight: 'bold',
    textTransform: 'uppercase',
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
    letterSpacing: 0.5,
    marginBottom: 0,
    paddingHorizontal: 15,
  },
  list_item: {
    color: 'white',
  },
  text: {
    fontSize: 15,
    lineHeight: 19,
    marginBottom: 0, // DO NOT CHANGE THIS, it breaks the design
  },
});
export default CompostMoreInfo;
