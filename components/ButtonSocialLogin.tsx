import React from 'react';
import {
  TouchableOpacity,
  StyleSheet,
  TouchableOpacityProps,
  StyleProp,
  TextStyle
} from 'react-native';
import Arrow from 'assets/svg/arrow-right.svg';
import Colors from 'constants/Colors';
import TitleText from './TitleText';

interface Props extends TouchableOpacityProps {
  label?: string;
  type?: 'primary' | 'secondary' | 'side' | 'inactive';
  labelStyle?: StyleProp<TextStyle>;
  SocialSvg?: any;
}

const ButtonSocialLogin: React.FC<Props> = ({
  label,
  type = 'primary',
  style,
  labelStyle,
  disabled,
  SocialSvg,
  ...props
}) => (
  <TouchableOpacity
    style={[styles.container, style, styles[type], disabled && styles.disabled]}
    disabled={disabled}
    {...props}
  >
    <SocialSvg />
    {!!label && <TitleText style={[styles.label, labelStyle]}>{label ?? 'undefined'}</TitleText>}
    {type === 'side' && <Arrow width={6} />}
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.touchResponsiveItems,
    height: 45,
    paddingHorizontal: 15,
  },
  ImageStyle:{
    height:40,
    width: 40,
    borderRadius: 50,
  },
  primary: {
    borderRadius: 44,
  },
  secondary: {
    borderRadius: 44,
    backgroundColor: Colors.progressBar,
    shadowColor: Colors.secondary,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.7,
    shadowRadius: 2,
    elevation: 2,
  },
  inactive: {
    borderRadius: 44,
    backgroundColor: Colors.progressBar,
  },
  side: {
    borderTopLeftRadius: 44,
    borderBottomLeftRadius: 44,
  },
  label: {
    color: Colors.secondary,
    fontSize: 15,
    flex: 1,
  },
  disabled: {
    backgroundColor: Colors.disableButton,
    opacity: 0.5,
  },
});

export default ButtonSocialLogin;