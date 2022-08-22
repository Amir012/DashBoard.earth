import React, { memo } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import ProfilePicture from 'components/ProfilePicture';
import TitleText from 'components/TitleText';
import SettingsIcon from 'assets/svg/settings.svg';
import MoreIcon from 'assets/svg/More.svg';
import Colors from '../../../constants/Colors';

interface Props {
  userData?: any;
  userId: string;
}

const Header: React.FC<Props> = ({ userId, userData }) => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();

  const handleSettingsPress = () => {
    navigation.navigate('Settings');
  };

  return (
    <>
      <View style={[styles.header, { marginTop: insets.top }]}>
        <View style={{ width: 25 }} />
        <View style={styles.userpickWrapper}>
          {userData && (
            <>
              <TouchableOpacity
                onPress={() =>
                  navigation.navigate('userAvatarScreen', {
                    userData,
                    userId,
                  })
                }
              >
                <ProfilePicture
                  Styles={styles.profile}
                  navigation={navigation}
                  displayName={userData?.displayName ?? 'undefined'}
                  profilePicture={userData?.profilePicture ?? null}
                />
                <View style={styles.Icon}>
                  <MoreIcon />
                </View>
              </TouchableOpacity>
            </>
          )}
        </View>
        <TouchableOpacity onPress={handleSettingsPress}>
          <SettingsIcon />
        </TouchableOpacity>
      </View>
      <View style={styles.usernameWrapper}>
        <TitleText style={styles.usernameText}>{userData?.displayName || ''}</TitleText>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 25,
    paddingTop: 10,
  },
  profile: {
    borderRadius: 60 / 2,
    width: 60,
    height: 60,
    borderColor: Colors.tagText,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.contrastBlueNotForGround,
  },
  Icon: {
    marginLeft: 40,
    marginTop: 40,
    position: 'absolute',
    flexDirection: 'row-reverse',
  },
  userpickWrapper: {
    marginTop: 5,
    justifyContent: 'center',
    height: 65,
  },
  usernameWrapper: {
    height: 65,
    justifyContent: 'center',
  },
  usernameText: {
    textAlign: 'center',
    color: Colors.mainlyGreen,
  },
});

export default memo(Header);
