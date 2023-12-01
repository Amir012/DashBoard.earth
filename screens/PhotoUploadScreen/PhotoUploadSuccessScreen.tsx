import React from 'react';
import { SafeAreaView, ScrollView, Image, Text, TouchableOpacity } from 'react-native';
import Button from 'components/Button';
import BackIcon from 'assets/svg/BackWhite.svg';
import { LanguageData } from 'services/state';
import { useRecoilState } from 'recoil';
import { LanguageTranslation } from 'utils/LanguageData';
import { mdStyles, styles } from './styles';
import Markdown from 'react-native-markdown-renderer';
import global from '../../services/global'
interface Props {
  navigation: any;
  route: any
}

const PhotoUploadSuccessScreen: React.FC<Props> = ({ navigation, route }) => {
  const language = useRecoilState(LanguageData);

  return (
    <SafeAreaView style={styles.successContainer}>
      <ScrollView style={styles.successScroll}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <BackIcon style={styles.resubmitBackIcon} />
        </TouchableOpacity>
        <Text style={styles.successTitle}>{LanguageTranslation('SUCCSESS_AC', language[0])}</Text>
        <Markdown style={mdStyles}>
          {
            route?.params?.res?.data?.updateUserActionItem?.userActionItem?.actionItem
              ?.richCompletionConfirmation
          }
        </Markdown>
        <Image
          style={styles.successImg}
          resizeMode="contain"
          source={require('../../assets/images/PhotoSuccessImg.png')}
        />
        <Button
          labelStyle={styles.resubmitBtnText}
          label={LanguageTranslation('DONE', language[0])}
          style={styles.successBtn}
          onPress={() => {
            if(global.navigation_tap === "PathDiscoverScreen" || global.previous_screen === "path_detail"){
              navigation.navigate("ActionScreenNew", { id: route?.params?.id });
              return;
            }
            navigation.navigate('ActionScreenNew', { id: route?.params?.id })}}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export default PhotoUploadSuccessScreen;
