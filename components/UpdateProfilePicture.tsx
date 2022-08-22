import React, { memo } from 'react';
import { View, Image, StyleSheet, TouchableOpacity } from 'react-native';
import TitleText from 'components/TitleText';
import Colors from 'constants/Colors';

interface Props {
  profilePicture?: any;
  displayName?: string;
  Styles?: any;
  textStyles?: any;
}

const UpdateProfilePicture: React.FC<Props> = ({
  Styles = null,
  profilePicture = undefined,
  displayName,
  navigation,
  textStyles = null,
}) => {
  if (displayName) {
    const array = displayName.split(' ');
    const firstLetter = array[0].charAt(0).toUpperCase();
    const secondLetter = array[1].charAt(0).toUpperCase();
    return profilePicture ? (
      <TouchableOpacity onPress={() => navigation.navigate('UpdateUserProfile')}>
        <Image source={{ uri: profilePicture?.url }} style={(styles.image, Styles)} />
      </TouchableOpacity>
    ) : (
      <View style={Styles ? { ...Styles } : styles.container}>
        <TouchableOpacity onPress={() => navigation.navigate('UpdateUserProfile')}>
          <TitleText
            style={
              textStyles
                ? (styles.shortageText, styles.color, textStyles)
                : (styles.shortageText, styles.color)
            }
          >
            {firstLetter + secondLetter}
          </TitleText>
        </TouchableOpacity>
      </View>
    );
  }
  return null;
};

const styles = StyleSheet.create({
  container: {
    width: 56,
    height: 56,
    borderRadius: 27,
    borderWidth: 3,
    borderColor: Colors.tagText,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.contrastBlueNotForGround,
  },
  color: {
    color: Colors.black,
  },
  image: {
    width: 56,
    height: 56,
    borderRadius: 27,
    borderWidth: 3,
    borderColor: Colors.tagText,
  },
  shortageText: {
    fontSize: 20,
    color: Colors.black,
  },
});

export default memo(UpdateProfilePicture);
