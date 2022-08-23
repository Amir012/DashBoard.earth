import React from 'react';
import { Text, View } from 'react-native';
import { styles } from './styles';
import { LanguageTranslation } from 'utils/LanguageData';
import { useRecoilState } from 'recoil';
import { LanguageData } from 'services/state';
import Button from 'components/Button';
import CustomYouButton from './CustomYouButton';
import Colors from 'constants/Colors';

const VersionTwoCard: React.FC<Props> = ({ onPress, onPressSavedAction, onPressAction }) => {
  const language = useRecoilState(LanguageData);
  return (
    <View>
      {/* <Text style={styles.versionTwoTitle}>{LanguageTranslation('YOUR_IMPACTS', language[0])}</Text>
      <Text style={styles.versionTwoDes}>
        {LanguageTranslation('YOU_PAGE_YOUR_IMPACTS_DESCRIPTION', language[0])}
      </Text> */}
      <CustomYouButton
        containerStyle={{ marginTop: 50 }}
        source={require('../../../assets/images/savedAction.png')}
        title={LanguageTranslation('saved_actions', language[0])}
        description={LanguageTranslation('SAVED_ACTIONS_SUBTITLE', language[0])}
        onPress={onPressSavedAction}
      />
      <CustomYouButton
        containerStyle={{ marginTop: 39, backgroundColor: Colors.secondrySkyGround }}
        source={require('../../../assets/images/savedAction.png')}
        title={LanguageTranslation('ACTIONS_YOU_HAVE_TAKEN', language[0])}
        description={LanguageTranslation('ACTIONS_YOU_HAVE_TAKEN_SUBTITLE', language[0])}
        onPress={onPressAction}
      />
      {/* <Button
        onPress={onPress}
        style={styles.versionTwoBtn}
        label={LanguageTranslation('BROWSE_PROGRAMS', language[0])}
      /> */}
    </View>
  );
};
export default VersionTwoCard;
