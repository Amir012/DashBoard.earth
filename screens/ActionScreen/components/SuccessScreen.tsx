import React from 'react';
import { StyleSheet, Image, Text, ScrollView, View } from 'react-native';
import Colors from 'constants/Colors';
import { SafeAreaView } from 'react-native-safe-area-context';
import Typography from 'constants/Typography';
import Button from 'components/Button';
import { LanguageTranslation } from 'utils/LanguageData';
import { useRecoilState, useRecoilValue, useSetRecoilState } from 'recoil';
import Markdown from 'react-native-markdown-display';
import { FromYouTab, LanguageData } from 'services/state';
import { default as ProgressImage } from 'react-native-image-progress';
import { ActivityIndicator } from 'react-native-paper';
import global from "services/global"
interface Props {}

const RegisterSuccessScreen: React.FC<Props> = ({ navigation, route }) => {
  const language = useRecoilState(LanguageData);
  const fromYouTab = useRecoilValue(FromYouTab);
  const richCompletionConfirmation =
    route?.params?.data?.data?.updateUserActionItem?.userActionItem?.actionItem
      ?.richCompletionConfirmation;
  const objectName = route?.params?.objectName;
  const actionId = route?.params?.id;
  const TreeImage = route?.params?.data?.data?.updateUserActionItem?.userActionItem?.image;

  const backNavigation = () => {
    if (fromYouTab) {
      navigation.navigate('TreeActionScreen', { id: actionId });
    }
    else if(global.navigation_tap==="PathDiscoverScreen"){
      navigation.navigate("ActionScreenNew",{id:actionId})
    }
    else {
      navigation.navigate('ActionScreenNew', { id: actionId });
    }
  };
  return (
    <SafeAreaView style={styles.container}>
      <Image
        source={require('../../../assets/images/backgroundImg.png')}
        resizeMode="cover"
        style={styles.img}
      />
      <ScrollView style={styles.scroll} bounces={false}>
        <ProgressImage
          renderIndicator={() => <ActivityIndicator color={Colors.boldGreenGround} />}
          resizeMode="stretch"
          borderRadius={100}
          style={styles.image}
          source={{ uri: TreeImage?.url }}
        />
        <Text style={styles.heading}>
          {LanguageTranslation('SUCCESS_EXCLAMATION_MARK', language[0])}
        </Text>
        <Text style={styles.subHeading}>
          {`“${objectName}” ${LanguageTranslation('IS_REGISTERED', language[0])}`}
        </Text>
        <View style={{ marginHorizontal: 26, marginTop: 16 }}>
          <Markdown style={mdStyles}>{richCompletionConfirmation ?? ''}</Markdown>
        </View>
        <Button
          style={styles.button}
          labelStyle={styles.buttonLabel}
          type="primary"
          label={LanguageTranslation('DONE', language[0])}
          onPress={backNavigation}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const mdStyles = StyleSheet.create({
  checkbox: {
    paddingBottom: 20,
  },
  heading2: {
    ...Typography.Actiontitles,
    textTransform: 'uppercase',
    color: Colors.boldBlue,
    letterSpacing: 0.5,
    marginBottom: 0,
  },
  heading3: {
    fontSize: 13,
    fontWeight: 'bold',
    color: Colors.boldBlue,
    letterSpacing: 0.5,
    marginBottom: 0,
  },
  heading1: {
    ...Typography.Actiontitles,
    textTransform: 'uppercase',
    color: Colors.boldBlue,
    letterSpacing: 0.5,
    marginBottom: 0,
  },
  list_item: {
    color: 'black',
    paddingVertical: 10
  },
  bullet_list: {
    marginVertical: 10
  },
  body: {
    ...Typography.Bodyregular,
    color: Colors.black,
    marginBottom: 0,
  },
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.waterGreen,
    paddingTop: 13,
  },
  scroll: {
    flexGrow: 1,
  },
  img: {
    height: 660,
    width: '100%',
    position: 'absolute',
    bottom: 0,
  },
  backButton: {
    paddingHorizontal: 26,
  },
  image: {
    width: 150,
    height: 150,
    alignItems: 'center',
    alignSelf: 'center',
    borderRadius: 100,
    marginTop: 23,
  },
  heading: {
    ...Typography.Headinglarge,
    color: Colors.primaryGround900,
    marginHorizontal: 26,
    textAlign: 'center',
    marginTop: 13,
  },
  subHeading: {
    ...Typography.HeadingMedium,
    color: Colors.primaryGround900,
    marginHorizontal: 26,
    textAlign: 'center',
    marginTop: 13,
  },
  title: {
    ...Typography.Label,
    color: Colors.boldBlue,
    marginHorizontal: 26,
    textAlign: 'left',
    marginTop: 13,
  },
  des: {
    ...Typography.Bodyregular,
    color: Colors.primaryGround900,
    marginHorizontal: 26,
    textAlign: 'left',
    marginTop: 16,
  },
  hyperlink: {
    ...Typography.hyperLink,
    color: Colors.boldBlue,
    marginHorizontal: 26,
    textAlign: 'left',
    marginTop: 16,
    textDecorationLine: 'underline',
  },
  button: {
    marginHorizontal: 26,
    marginBottom: 26,
    marginTop: 52,
    backgroundColor: Colors.lightGreen,
  },
  buttonLabel: {
    color: Colors.primaryGround900,
  },
});

export default RegisterSuccessScreen;
