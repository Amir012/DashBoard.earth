import React from 'react';
import { View, TouchableOpacity, Image, Text } from 'react-native';
import Colors from 'constants/Colors';
import Typography from 'constants/Typography';
import { useRecoilState, useRecoilValue, useSetRecoilState } from 'recoil';
import { LanguageData, LoggedInUserEmail, LoggedInUserId, OwnerID, TrackId } from 'services/state';
import { LanguageTranslation } from 'utils/LanguageData';
import CustomActivityIndicator from './ActivityIndicator';
import { analytics } from 'services/analytics';
import { useSegment } from 'hooks/useSegment';
import AttentionBellIcon from 'assets/svg/AttentionBellToday.svg';
import { styles } from './styles';
interface Props { }
const ProgramActionCard: React.FC<Props> = ({
  screenName,
  onPress,
  item,
  navigation,
}) => {
  const language = useRecoilState(LanguageData);
  const { Segment } = useSegment();
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const loggedInUserEmail = useRecoilValue(LoggedInUserEmail);
  const setOwnerId = useSetRecoilState(OwnerID);
  const setTrackId = useSetRecoilState(TrackId);

  const handleTakeAction = () => {
    if (!item) {
      navigation.replace('PathOnboarding');
    } else {
      analytics.track('program detail page - open', {
        $track_name: item?.localeStrings?.name,
      });
      Segment?.cio?.track(loggedInUserId, {
        name: 'program detail page - open', data: {
          $track_name: item?.localeStrings?.name,
        }
      });
      // Segment?.cio?.identify(loggedInUserId, {
      //   $track_name: item?.localeStrings?.name,
      //   email: loggedInUserEmail
      // });
      setOwnerId(item?.ownerId);
      setTrackId(item?.id);
      navigation.navigate('ProgramsDetail', {
        ownerId: item?.ownerId,
        trackId: item?.id,
        trackItem: item,
      });
    }
  };
  return (
    <TouchableOpacity
      style={styles.actionCardContainer}
      onPress={screenName ? onPress : () => handleTakeAction()}
    >
      <View style={styles.actionCardSubContainer}>
        <View style={styles.actionCardImage}>
          <CustomActivityIndicator
            style={[styles.actionCardImage, { position: 'absolute' }]}
            color={Colors.boldBlue}
          />
          <Image
            style={styles.actionCardImage}
            source={{ uri: item?.photo?.url }}
          />
        </View>
        <View style={{ flexDirection: 'row' }}>
          <Text
            style={[
              styles.actionCardTitle,
              { flex: item?.careActionDueDate ? 0.8 : 1 },
              Typography.HeadingSmall,
            ]}
          >
            {item?.localeStrings?.name}
          </Text>
          {item?.careActionDueDate ? (
            <AttentionBellIcon
              style={{
                marginHorizontal: 26,
                marginTop: 22,
                right: 0,
                position: 'absolute',
              }}
            />
          ) : null}
        </View>
        <Text style={[styles.actionCardSubTitleText, Typography.Label]}>
          {LanguageTranslation('WITH', language[0])} {item?.owner?.displayName}
        </Text>
        <Text
          style={[styles.actionCardDescriptionText, Typography.Bodyregular]}
          numberOfLines={4}
        >
          {item?.localeStrings?.description}
        </Text>
      </View>
      <TouchableOpacity
        style={styles.actionCardBtn}
        onPress={screenName ? onPress : () => handleTakeAction()}
      >
        {screenName ? (
          <Text style={[styles.actionCardBtnText, Typography.ButtonCopy]}>
            {LanguageTranslation('Learn_more', language[0])}
          </Text>
        ) : (
          <Text style={[styles.actionCardBtnText, Typography.ButtonCopy]}>
            {item
              ? `${LanguageTranslation('TAKE_ACTION', language[0])}`
              : 'Add Program'}
          </Text>
        )}
      </TouchableOpacity>
    </TouchableOpacity>
  );
};
export default ProgramActionCard;
