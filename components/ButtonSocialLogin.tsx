import React from "react";
import {
  TouchableOpacity,
  StyleSheet,
  TouchableOpacityProps,
  StyleProp,
  TextStyle,
  View,
  Text,
} from "react-native";
import Arrow from "assets/svg/arrow-right.svg";
import Colors from "constants/Colors";
import TitleText from "./TitleText";
import { LinearGradient } from "expo-linear-gradient";
interface Props extends TouchableOpacityProps {
  label?: string;
  type?: "primary" | "secondary" | "side" | "inactive";
  labelStyle?: StyleProp<TextStyle>;
  SocialSvg?: any;
  gradient?: any;
}

const ButtonSocialLogin: React.FC<Props> = ({
  label,
  type = "primary",
  style,
  labelStyle,
  disabled,
  SocialSvg,
  gradient,
  ...props
}) =>
  gradient === true ? (
    <View style={styles.Main_view}>
      <TouchableOpacity
        style={[
          styles.container,
          style,
          styles[type],
          disabled && styles.disabled,
         
        ]}
        disabled={disabled}
        {...props}
      >
        <SocialSvg />
        {!!label && (
          <Text style={[styles.label, labelStyle]}>
            {label ?? "undefined"}
          </Text>
        )}
        {type === "side" && <Arrow width={6} />}
      </TouchableOpacity>
    </View>
  ) : (
    <LinearGradient
      style={styles.gradient}
      locations={[0, 0.7, 1]}
      colors={[Colors.login_gradient, Colors.login_gradient_2]}
      start={{ x: 0, y: 1 }}
      end={{ x: 1, y: 0.5 }}
    >
      <TouchableOpacity
        style={[
          styles.container,
          style,
          styles[type],
          disabled && styles.disabled,
        ]}
        disabled={disabled}
        {...props}
      >
        <SocialSvg />
        {!!label && (
          <TitleText style={[styles.label, labelStyle]}>
            {label ?? "undefined"}
          </TitleText>
        )}
        {type === "side" && <Arrow width={6} />}
      </TouchableOpacity>
    </LinearGradient>
  );

const styles = StyleSheet.create({
  gradient: {
    width: "88%",
    height: 45,
    alignSelf: "center",
    alignItems: "center",
    borderRadius: 50,
    marginTop: 10,
    paddingTop: "0.1%",
  },
  Main_view: {
    width: "88%",
    height: 48,
    alignSelf: "center",
    alignItems: "center",
    borderRadius: 50,
    marginTop: 10,
    paddingTop: "0.1%",
  },
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.touchResponsiveItems,
    height: 45,
    paddingHorizontal: 15,
  },
  ImageStyle: {
    height: 40,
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
