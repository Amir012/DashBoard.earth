import React from 'react';
import { View, TouchableOpacity, StyleSheet, StyleProp, ViewStyle, TextStyle } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Back from 'assets/svg/back.svg';
import Colors from 'constants/Colors';
import TitleText from './TitleText';

interface Props {
  title?: string;
  showBackButton?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  titleStyle?: StyleProp<TextStyle>;
  customBack?: any
}

const Header: React.FC<Props> = ({
  customBack,
  title,
  showBackButton = false,
  containerStyle,
  titleStyle,
}) => {
  const navigation = useNavigation();
  const handleBackPress = () => {
    navigation.goBack();
  };

  return (
    <View style={[styles.container, containerStyle]}>
      {showBackButton ? (
        <TouchableOpacity
          onPress={customBack ? customBack : handleBackPress}
          style={styles.backButton}
        >
          <Back width={18} color={Colors.touchResponsiveItems} />
        </TouchableOpacity>
      ) : (
        <View style={styles.placeholder} />
      )}
      <TitleText style={[styles.titleText, titleStyle]}>{title || null}</TitleText>
      <View style={styles.placeholder} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 15,
  },
  backButton: {
    paddingHorizontal:15,
    width:44,
    height:44,
    justifyContent:'center',
    alignItems:'center'

  },
  titleText: {
    textAlign: 'center',
    textTransform: 'capitalize',
  },
  placeholder: {
    height: 25,
    width: 25,
  },
});

export default Header;
