import React, { useState, useCallback, useMemo } from 'react';
import { Image, View, StyleSheet, TouchableOpacity } from 'react-native';
import Button from 'components/Button';
import TitleText from 'components/TitleText';
import RegularText from 'components/RegularText';
import Colors from 'constants/Colors';
import { Action } from 'modules/Actions';
import { analytics } from 'services/analytics';
import { hyphenateSync as hyphenate } from 'hyphen/en';
import { ActivityIndicator } from 'react-native-paper';
import { useSegment } from '../../hooks/useSegment';
import WhoCompleted from '../ActionScreen/components/WhoCompleted';
import Typography from 'constants/Typography';

interface Props {
  action: Action;
  onPress(action: Action): void;
  disabled: boolean;
  goals: object;
  trackActions: any;
  containerStyle: any;
  buttonStyle: any;
}

const ActionCard: React.FC<Props> = ({
  completors,
  screenName,
  action,
  onPress,
  disabled,
  containerStyle,
  buttonStyle,
}) => {
  let {
    photo,
    title,
    userActions,
    discoveryDescription,
    callToAction,
    id,
    actionTags,
    ownerName,
  } = action;
  title =
    screenName === 'ProgramDiscoveryList' || screenName === 'ProgramDetail'
      ? action?.localeStrings?.title
      : title;
  callToAction =
    screenName === 'ProgramDiscoveryList' || screenName === 'ProgramDetail'
      ? action?.localeStrings?.callToAction
      : callToAction;
  discoveryDescription =
    screenName === 'ProgramDiscoveryList' || screenName === 'ProgramDetail'
      ? action?.localeStrings?.discoveryDescription
      : discoveryDescription;
  const { Segment } = useSegment();
  const [imageLoad, setImage] = useState(true);

  const styles = StyleSheet.create({
    container: {
      marginBottom: 5,
      marginTop: 10,
      marginHorizontal: 16,
      borderRadius: 15,
      backgroundColor: userActions?.nodes[0]?.complete
        ? Colors.newGroundGreen
        : userActions?.nodes[0]?.actionStarted
        ? Colors.lightYellow
        : 'transparent',
    },
    subContainer: {
      height: 310,
      flexDirection: 'row',
      backgroundColor: Colors.boldBlue,
      borderRadius: 15,
    },
    buttonHeight: {
      backgroundColor: Colors.activeButtonColor,
      height: 36,
    },
    left: {
      bottom: 0,
      position: 'absolute',
      marginVertical: 14,
      alignSelf: 'center',
      width: '90%',
    },
    image: {
      width: imageLoad ? '100%' : 0,
      height: imageLoad ? 160 : 0,
      marginBottom: imageLoad ? 12 : 0,
      resizeMode: 'cover',
      borderTopLeftRadius: 15,
      borderTopRightRadius: 15,
    },
    title: {
      color: Colors.white,
      marginBottom: 12,
      textTransform: 'none',
    },
    description: {
      color: Colors.white,
    },
    loader: {
      display: 'flex',
      alignItems: 'center',
      alignContent: 'center',
      height: 160,
      width: '100%',
      justifyContent: 'center',
    },
    ActionButtonText: {
      color: Colors.primaryGround900,
      textAlign: 'center',
    },
  });

  const handlePress = useCallback(() => {
    analytics.track('action card - open program', {
      ownerName: action?.ownerName,
      type: callToAction,
      title: title,
      id: action?.id,
      previous_screen: screenName,
      actionTags: action?.actionTags,
      action_program_name: null,
      '# users completed': userActions?.totalCount ?? 'undefined',
    });
    Segment.trackWithProperties('action card - open program', {
      ownerName: action?.ownerName,
      type: callToAction,
      title: title,
      id: action?.id,
      previous_screen: screenName,
      actionTags: action?.actionTags,
      action_program_name: null,
      '# users completed': userActions?.totalCount ?? 'undefined',
    });
    analytics.people_set_once({
      $action_cards_opened: 0,
    });
    analytics.people_increment({
      $action_cards_opened: 1,
    });
    onPress(action);
  }, []);

  React.useEffect(() => {}, []);
  const hyphenatedTitle = useMemo(() => hyphenate(title), [title]);

  const hyphenatedDescription = useMemo(
    () => hyphenate(discoveryDescription),
    [discoveryDescription]
  );

  const handleImage = () => {
    setImage(!imageLoad);
  };
  return (
    <TouchableOpacity
      disabled={disabled}
      onPress={handlePress}
      style={[styles.container, containerStyle]}
    >
      <View style={styles.subContainer}>
        <View style={{ flexDirection: 'column', width: '100%' }}>
          <Image
            style={styles.image}
            source={{ uri: photo?.url }}
            onLoadStart={handleImage}
            onLoadEnd={handleImage}
          />
          {!imageLoad && photo?.url ? (
            <View style={styles.loader}>
              <ActivityIndicator color={Colors.warmNaturalType} size='small' />
            </View>
          ) : null}
          {completors ? (
            <View style={{ marginBottom: 10, paddingHorizontal: 12 }}>
              <WhoCompleted
                completors={completors || []}
                totalCount={userActions?.totalCount ?? 'undefined'}
              />
            </View>
          ) : null}
          <View style={{ paddingHorizontal: 16 }}>
            <TitleText
              style={[styles.title, Typography.HeadingSmall]}
              numberOfLines={1}
            >
              {hyphenatedTitle || 'undefined'}
            </TitleText>
            <RegularText
              style={[styles.description, Typography.Bodyregular]}
              numberOfLines={2}
            >
              {discoveryDescription ? hyphenatedDescription : 'undefined'}
            </RegularText>
          </View>
          <View style={[styles.left, buttonStyle]}>
            <Button
              style={styles.buttonHeight}
              disabled={disabled}
              label={callToAction || 'undefined'}
              onPress={handlePress}
            />
          </View>
        </View>
      </View>
      {userActions?.nodes[0]?.complete ||
      userActions?.nodes[0]?.actionStarted ? (
        <View style={{ height: 34, justifyContent: 'center' }}>
          <RegularText style={[styles.ActionButtonText, Typography.Label]}>
            {userActions?.nodes[0]?.complete
              ? `Completed`
              : `RETURN AND FINISH`}
          </RegularText>
        </View>
      ) : null}
    </TouchableOpacity>
  );
};

export default ActionCard;
