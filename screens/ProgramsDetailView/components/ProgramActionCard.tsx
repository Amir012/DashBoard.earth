import React, { useState, useCallback, useMemo } from 'react';
import { Image, View, TouchableOpacity } from 'react-native';
import TitleText from 'components/TitleText';
import RegularText from 'components/RegularText';
import Colors from 'constants/Colors';
import { Action } from 'modules/Actions';
import { analytics } from 'services/analytics';
import { hyphenateSync as hyphenate } from 'hyphen/en';
import { ActivityIndicator } from 'react-native-paper';
import { useSegment } from '../../../hooks/useSegment';
import Typography from 'constants/Typography';
import Duration from 'components/Duration';
import { LanguageTranslation } from 'utils/LanguageData';
import Time from 'assets/svg/clockTransparent.svg';
import WhoCompletedProgram from 'screens/ProgramsDetailView/components/WhoCompletedProgram';
import { useRecoilState, useRecoilValue } from 'recoil';
import { LanguageData, LoggedInUserId } from 'services/state';
import { styles } from './styles';


interface Props {
  action?: any;
  onPress(action: Action): void;
  disabled?: boolean;
  trackName?: any;
  data?:any;
  goals?: object;
  trackActions?: any;
  BackgroundColor?: any;
  containerStyle?: any;
  trackTitle?: string;
  completors?: any;
  screenName?: string
}

const ProgramActionCard: React.FC<Props> = ({
  completors,
  screenName,
  trackName,
  data,
  trackTitle,
  action,
  BackgroundColor,
  onPress,
  disabled,
  containerStyle,
}) => {
  const language = useRecoilState(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  let {
    photo,
    title,
    userActions,
    discoveryDescription,
    callToAction,
    allUserActions,
  } = action;
  title = action?.localeStrings?.title;
  callToAction = action?.localeStrings?.callToAction;
  discoveryDescription = action?.localeStrings?.discoveryDescription;
  const { Segment } = useSegment();
  const [imageLoad, setImage] = useState(true);


  const handlePress = useCallback(() => {
    analytics.track('action card - open program', {
      ownerName: trackTitle,
      type: callToAction,
      title: title,
      id: action?.id,
      '# users completed': userActions?.totalCount ?? 'undefined',
      previous_screen: screenName,
      action_program_name: trackName,
      action_tags: action?.tags,
    });
    Segment?.cio?.track(loggedInUserId,{name:'action card - open program', data:{
      ownerName: trackTitle,
      type: callToAction,
      title: title,
      id: action?.id,
      '# users completed': userActions?.totalCount ?? 'undefined',
      previous_screen: screenName,
      action_program_name: trackName,
      action_tags: action?.tags,
    }});
    // Segment.identify(loggedInUserId);
    analytics.people_set_once({
      $action_cards_opened: 0,
    });
    analytics.people_increment({
      $action_cards_opened: 1,
    });
    onPress(action);
  }, []);

  React.useEffect(() => { }, []);
  const hyphenatedTitle = useMemo(() => hyphenate(title), [title]);

  const handleImage = () => {
    setImage(!imageLoad);
  };

  const getColorForAction = (useractionsData:any) => {
    let index = 0;
    if(useractionsData?.length > 1 && useractionsData[0]?.complete === false && useractionsData[0]?.actionStarted === null){
      index = 1
    }
    let actionData = useractionsData[index];   
    if(actionData){
      let colorIs = 'transparent';
      if(actionData?.action?.selfVerifiable === false){
        if(actionData?.complete === false){
          if(actionData?.actionStarted !== null){
            colorIs = Colors.accentCoral;
          }
        }else{
          if(actionData?.verified === false){
            if(actionData?.rejected === false){
              colorIs = Colors.lightYellow;
            }else{
              colorIs = Colors.milanoRed;
            }
          }else{
            colorIs = Colors.newGroundGreen;
          }
        }
      }else{
        if(actionData?.complete === false){
          if(actionData?.actionStarted !== null){
            colorIs = Colors.accentCoral;
          }
        }else{
          colorIs = Colors.mainlyBlue;
        }
      }
      return colorIs;
    }
  }

  const getStatusForAction = (useractionsData:any) => {
    let index = 0;
    if(useractionsData?.length > 1 && useractionsData[0]?.complete === false && useractionsData[0]?.actionStarted === null){
      index = 1
    }
    let actionData = useractionsData[index];
    if(actionData){
      if(actionData?.action?.selfVerifiable === false){
        if(actionData?.complete === false){
          if(actionData?.actionStarted !== null){
            return(
              <View style={{ height: 47, justifyContent: 'center' }}>
                <RegularText style={[styles.programActionButtonText, Typography.Label,{color:Colors.black}]}>
                    {LanguageTranslation('RETURN_AND_FINISH', language[0])}
                </RegularText>
              </View>
            )
          }
        }else{
          if(actionData?.verified === false){
            if(actionData?.rejected === false){
              return(
                <View style={{ height: 47, justifyContent: 'center' }}>
                  <RegularText style={[styles.programActionButtonText, Typography.Label,{color:Colors.black}]}>
                    Pending Verification
                  </RegularText>
                </View>
              )
            }else{
              return(
                <View style={{ height: 47, justifyContent: 'center' }}>
                  <RegularText style={[styles.programActionButtonText, Typography.Label]}>
                    Needs Follow up
                  </RegularText>
                </View>)
            }
          }else{
            return(
              <View style={{ height: 47, justifyContent: 'center' }}>
                <RegularText style={[styles.programActionButtonText, Typography.Label]}>
                  Verified
                </RegularText>
              </View>)
          }
        }
      }else{
        if(actionData?.complete === false){
          if(actionData?.actionStarted !== null){
            return(
              <View style={{ height: 47, justifyContent: 'center' }}>
                <RegularText style={[styles.programActionButtonText, Typography.Label,{color:Colors.black}]}>
                    {LanguageTranslation('RETURN_AND_FINISH', language[0])}
                </RegularText>
              </View>)
          }
        }else{
          return(
            <View style={{ height: 47, justifyContent: 'center' }}>
              <RegularText style={[styles.programActionButtonText, Typography.Label]}>
                  {LanguageTranslation('COMPLETED', language[0])}
              </RegularText>
            </View>)
        }
      }
    }
  }

  return (
    <TouchableOpacity
      disabled={disabled}
      onPress={handlePress}
      style={[
        styles.programActionContainer,
        {
          backgroundColor:  getColorForAction(userActions?.nodes)
        },
        containerStyle,
      ]}
    >
      <View
        style={[
          styles.programActionSubContainer,
          {
            backgroundColor: BackgroundColor
              ? BackgroundColor
              : Colors.boldBlue,
          },
        ]}
      >
        <View style={{ width: '100%' }}>
          <View style={styles.programActionImageBackground}>
            <View
              style={[
                styles.programActionImageBackground,
                { position: 'absolute', justifyContent: 'center' },
              ]}
            >
              <ActivityIndicator
                color={Colors.warmNeutralGround}
                size='small'
              />
            </View>
            <Image
              style={styles.programActionImage}
              source={{ uri: photo?.url }}
              onLoadStart={handleImage}
              onLoadEnd={handleImage}
            />
          </View>
          {completors ? (
            <View style={styles.programActionTop}>
              <WhoCompletedProgram
                completors={completors || []}
                totalCount={allUserActions?.totalCount ?? 'undefined'}
              />
              {action?.timeRequired === null ||
                (action?.timeRequired?.hours === 0 &&
                  action?.timeRequired?.minutes === 0) ? null : (
                <Duration
                  icon={<Time />}
                  textStyle={{
                    color: Colors.lightYellow,
                    fontSize: 10,
                    fontFamily: 'karla-bold',
                    lineHeight: 16,
                  }}
                  duration={action?.timeRequired ?? 'undefined'}
                />
              )}
            </View>
          ) : null}
          <View style={{ paddingHorizontal: 16, height: 110 }}>
            <TitleText
              style={[styles.programActionTitle, Typography.HeadingSmall]}
              numberOfLines={2}
            >
              {hyphenatedTitle || 'undefined'}
            </TitleText>
            {discoveryDescription !== null ? (
              <RegularText
                style={[
                  styles.programActionDescription,
                  Typography.Bodyregular,
                ]}
                numberOfLines={3}
              >
                {discoveryDescription}
              </RegularText>
            ) : null}
          </View>
        </View>
      </View>
      {getStatusForAction(userActions?.nodes)}
      {/* {userActions?.nodes[0]?.complete ||
        userActions?.nodes[0]?.actionStarted ? (
        <View style={{ height: 47, justifyContent: 'center' }}>
          <RegularText
            style={[styles.programActionButtonText, Typography.Label]}
          >
            {userActions?.nodes[0]?.complete
              ? `${LanguageTranslation('COMPLETED', language[0])}`
              : `${LanguageTranslation('RETURN_AND_FINISH', language[0])}`}
          </RegularText>
        </View>
      ) : 
      <>
      {userActions?.nodes[1]?.complete ? (
        <View style={{ height: 47, justifyContent: 'center' }}>
          <RegularText
            style={[styles.programActionButtonText, Typography.Label]}
          >
            {LanguageTranslation('COMPLETED', language[0])}
          </RegularText>
        </View>):null}
      </>} */}
    </TouchableOpacity>
  );
};

export default ProgramActionCard;
