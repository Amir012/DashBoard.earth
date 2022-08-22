import { TouchableOpacity, Text, View, StyleSheet } from 'react-native';
import * as React from 'react';
import ClapInactiveIcon from 'assets/svg/clap-inactive.svg';
import ClapActiveIcon from 'assets/svg/clap.svg';
import Colors from '../../constants/Colors';
import ProfilePicture from '../../components/ProfilePicture';

const TabItem = ({
  userActionId,
  createReaction,
  userId,
  totalCount,
  displayName,
  profilePicture,
  action,
}) => {
  const [Count, setCount] = React.useState(totalCount);

  const handleClapsPress = async () => {
    createReaction({
      variables: {
        userActionId,
        userId,
        reacterId: userId,
        actionId: action?.id,
      },
    });

    setCount(Count + 1);
  };

  return (
    <View style={styles.container}>
      <View style={styles.items}>
        <ProfilePicture
          Styles={styles.profilePicture}
          textStyles={styles.profileText}
          displayName={displayName}
          profilePicture={profilePicture}
        />
        <View style={styles.description}>
          <Text style={styles.desc} numberOfLines={3}>
            {action?.localeStrings?.title || action?.title}
          </Text>
        </View>
        <View style={styles.claps}>
          <TouchableOpacity onPress={handleClapsPress}>
            {Count > 0 ? <ClapActiveIcon /> : <ClapInactiveIcon />}
          </TouchableOpacity>
          <TouchableOpacity style={styles.total} onPress={() => null}>
            <Text style={styles.count}>{`${Count ?? 'undefined'}`}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 20,
    marginTop: 20,
    width: '100%',
    height: 120,
    backgroundColor: Colors.lowContrastGround800,
    justifyContent: 'center',
    padding: 8,
  },
  count: {
    color: Colors.touchResponsiveItems,
    marginTop: 10,
    alignSelf: 'center',
  },
  total: {
    justifyContent: 'center',
  },
  claps: {
    justifyContent: 'center',
    flexDirection: 'column',
  },
  description: {
    justifyContent: 'center',
    width: 160,
    flex: 1,
  },
  desc: {
    color: 'white',
    fontWeight: 'bold',
    flexWrap: 'wrap',
    alignSelf: 'center',
  },
  profileText: {
    color: 'black',
    fontSize: 15,
  },
  profilePicture: {
    width: 85,
    height: 85,
    borderRadius: 85 / 2,
    borderWidth: 3,
    borderColor: Colors.tagText,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.contrastBlueNotForGround,
  },
  items: {
    flexDirection: 'row',
  },
});

export { TabItem };
