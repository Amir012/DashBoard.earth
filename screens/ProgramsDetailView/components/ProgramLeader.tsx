import React from 'react';
import { Image, View, TouchableOpacity, Text } from 'react-native';
import { Action } from 'modules/Actions';
import Typography from 'constants/Typography';
import { mdStyles, styles } from './styles';
import Markdown from 'react-native-markdown-renderer';

interface Props {
  action: Action;
  isOwner: any;
  onPress(action: Action): void;
}

const ProgramLeader: React.FC<Props> = ({ isOwner, action, onPress }) => {
  const array = action?.actor?.displayName.split(' ');
  const firstLetter = array[0]?.charAt(0)?.toUpperCase();
  const secondLetter = array[1]?.charAt(0)?.toUpperCase();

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
          }}
        >
          {action?.actor?.userProfile ? (
            <Markdown style={mdStyles}>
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
