import React, { useEffect } from 'react';
import { Image, View, TouchableOpacity, Text, Linking } from 'react-native';
import { Action } from 'modules/Actions';
import Typography from 'constants/Typography';
import { mdStyles, styles } from './styles';
import Markdown from 'react-native-markdown-display';
import { analytics } from 'services/analytics';
import { useSegment } from 'hooks/useSegment';
import { useRecoilValue } from 'recoil';
import { LoggedInUserId } from 'services/state';

interface Props {
  action?: any;
  isOwner?: any;
  trackName?: any;
  groupName?: any;
  onPress(action: Action): void;
}

const ProgramLeader: React.FC<Props> = ({ isOwner, action, onPress, trackName, groupName }) => {
  const array = action?.actor?.displayName.split(' ');
  const firstLetter = array[0]?.charAt(0)?.toUpperCase();
  const secondLetter = array[1]?.charAt(0)?.toUpperCase();
  const getUserID = useRecoilValue(LoggedInUserId);
  const { Segment } = useSegment();

  const callAnalytics = (myCode: any) => {
    analytics.track('local_leader_contact_info_clicked', {
      track_name: trackName,
      group_name: groupName,
      md_code: myCode,
      user_name: action?.actor?.displayName
    });
    Segment?.cio?.track(getUserID,{name:'local_leader_contact_info_clicked', data:{
      track_name: trackName,
      group_name: groupName,
      md_code: myCode,
      user_name: action?.actor?.displayName
    }});
  }
  const onLinkPress = (url:any) => {
    if (url.includes("@")) {
      callAnalytics("mailto")
      Linking.openURL(url);
    }
    else {
      callAnalytics("tel")
      Linking.openURL(url)
    }
  }

  return (
    <TouchableOpacity disabled={!isOwner && true} onPress={isOwner && onPress}>
      <View style={styles.leaderProfile}>
        {action?.actor?.profilePicture ? (
          <Image
            style={styles.leaderImage}
            resizeMode="cover"
            source={{ uri: action?.actor?.profilePicture?.url }}
          />
        ) : (
          <View style={[styles.leaderView]}>
            <Text style={[styles.leaderTextTitle, Typography.HeadingSmall]}>
              {firstLetter + secondLetter}
            </Text>
          </View>
        )}
        <View
          style={{
            width: '60%',
            marginTop: 17,
            marginRight: 4,
            paddingRight:20,
          }}
        >
          {action?.actor?.userProfile ? (
            <Markdown style={mdStyles} onLinkPress={onLinkPress}>
              {action?.actor?.userProfile?.localLeaderInfo || 'LocalLeaderInfo is not available'}
            </Markdown>
          ) : null}
          <TouchableOpacity disabled={!isOwner && true} onPress={isOwner && onPress}>
            <Text style={[styles.leaderContact, Typography.Label]}>
              {isOwner && 'Your Dashboard'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default ProgramLeader;
