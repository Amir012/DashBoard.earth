import React from 'react';
import { View, TouchableOpacity, Image, Text } from 'react-native';
import Colors from 'constants/Colors';
import Typography from 'constants/Typography';
import { useRecoilState, useRecoilValue } from 'recoil';
import { LanguageData, LoggedInUserId } from 'services/state';
import { LanguageTranslation } from 'utils/LanguageData';
import { analytics } from 'services/analytics';
import RegularText from 'components/RegularText';
import { styles } from './styles';
import { useSegment } from 'hooks/useSegment';
interface Props {}
const ProgramEmptyActionCard: React.FC<Props> = ({ item, navigation }) => {
  const language = useRecoilState(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const {Segment} = useSegment();

  const handleTakeAction = () => {
    analytics.track('program page - open', {
      $track_name: item?.localeStrings?.name,
    });
    Segment?.cio?.track(loggedInUserId,{name:'program page - open', data:{
      $track_name: item?.localeStrings?.name,
    }});
    navigation.navigate('ProgramsDetail', { trackId: item?.id, trackItem: item });
  };
  return (
    <TouchableOpacity
      style={styles.actionCardContainer}
      onPress={item ? () => handleTakeAction() : () => navigation.replace('ProgramSelection')}
    >
      <View style={styles.actionCardSubContainer}>
        <Image
          style={styles.emptyCardImage}
          resizeMode="cover"
          source={require('../../../assets/images/image.png')}
        />
        <View style={{ width: '80%', alignSelf: 'center', marginVertical: 20 }}>
          <RegularText
            style={[
              { color: Colors.primaryGround900, textAlign: 'center' },
              Typography.HeadingSmall,
            ]}
          >
            {'You are not enrolled in any program yet'}
          </RegularText>
        </View>
      </View>
      <TouchableOpacity
        style={styles.actionCardBtn}
        onPress={item ? () => handleTakeAction() : () => navigation.replace('ProgramSelection')}
      >
        <Text style={[styles.actionCardBtnText, Typography.ButtonCopy]}>
          {item ? `${LanguageTranslation('TAKE_ACTION', language[0])}` : 'Add Program'}
        </Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
};
export default ProgramEmptyActionCard;
