import React from 'react';
import { Text, View, Image } from 'react-native';
import { styles } from './styles';
import { LanguageTranslation } from 'utils/LanguageData';
import { useRecoilState } from 'recoil';
import { LanguageData } from 'services/state';
import Button from 'components/Button';
import CustomYouButton from './CustomYouButton';
import Colors from 'constants/Colors';

const VersionThreeCard: React.FC<Props> = ({ onPressSavedAction, onPressAction, onPress }) => {
  const language = useRecoilState(LanguageData);
  return (
    <View>
      <View style={styles.versionThreeGifView}>
        <Text style={styles.GifText}>{'Slot for animated Gif'}</Text>
        <Text style={styles.dimensionText}>{'295 x 180'}</Text>
      </View>
      {/* <Text style={styles.versionThreeTitle}>
        {LanguageTranslation('YOUR_IMPACTS', language[0])}
      </Text>
      <Text style={styles.versionThreeDes}>
        {
          'Become a hero to the evironment around you. When you take action in the app, data about your impact will update below.'
        }
      </Text> */}
      {/* <View style={styles.impactView}>
        <Text style={styles.impactThemeText}>{'impacts Theme '}</Text>
        <View style={styles.impactHorizontalBorder} />
        <Text style={styles.impactUnitText}>{'5,317 '}</Text>
        <Text style={styles.impectDes}>
          {'Gallons water diverted from runoff by your tree on an annual basis.'}
        </Text>
        <View style={styles.impactHorizontalBorderOne} />
        <Text style={styles.KnowText}>{'Did you know?'}</Text>
        <View style={styles.impactRowView}>
          <Image source={require('../../../assets/images/Frame.png')} style={styles.impactImg} />
          <Text style={styles.impactDes}>
            {
              'Fun fact one, related to program goes here. Jess is working on this content. It will likely be two sentences'
            }
          </Text>
        </View>
        <View style={styles.impactHorizontalBorderTwo} />
      </View> */}
      <View style={{ backgroundColor: Colors.warmNaturalType, marginTop: 40 }}>
        <CustomYouButton
          containerStyle={{ marginTop: 20 }}
          source={require('../../../assets/images/savedAction.png')}
          title={LanguageTranslation('saved_actions', language[0])}
          description={LanguageTranslation('SAVED_ACTIONS_SUBTITLE', language[0])}
          onPress={onPressSavedAction}
        />
        <CustomYouButton
          containerStyle={{
            marginTop: 39,
            marginBottom: 20,
            backgroundColor: Colors.secondrySkyGround,
          }}
          source={require('../../../assets/images/savedAction.png')}
          title={LanguageTranslation('ACTIONS_YOU_HAVE_TAKEN', language[0])}
          description={LanguageTranslation('ACTIONS_YOU_HAVE_TAKEN_SUBTITLE', language[0])}
          onPress={onPressAction}
        />
      </View>
      <Button
        onPress={onPress}
        style={styles.versionThreeBtn}
        label={LanguageTranslation('BROWSE_PROGRAMS', language[0])}
      />
    </View>
  );
};
export default VersionThreeCard;
