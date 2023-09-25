import React, { useState } from "react";
import {
  View,
  StyleSheet,
  StyleProp,
  ViewStyle,
  TextInputProps,
  TextStyle,
  TextInput,
} from "react-native";
import Colors from "constants/Colors";
import RegularText from "./RegularText";
import Typography from "constants/Typography";
import { Icon } from "native-base";
import { TouchableOpacity } from "react-native-gesture-handler";
import BackIcon from "../assets/svg/BackIconBeta.svg";
import { Ionicons } from "@expo/vector-icons";

interface Props extends TextInputProps {
  style?: StyleProp<ViewStyle>;
  inputStyle?: StyleProp<TextStyle>;
  error?: string | undefined;
  source?: any;
  right?: any;
  ref?: React.RefObject<HTMLButtonElement>;
  label?: any;
  colorProp?: any;
  textColorProp?: any;
  outlineProp?: any;
  errorStyle?: any;
  underline?: any;
  errorContainer?: any;
  secureTextEntry?: any;
  passwordIcon?: any;
  passwordIconfunction?: any;
}

const BetaInput: React.FC<Props> = React.forwardRef<TextInput, Props>(
  (
    {
      underline,
      errorContainer,
      errorStyle,
      style,
      inputStyle,
      error,
      source,
      right,
      label,
      colorProp,
      outlineProp,
      textColorProp,
      secureTextEntry,
      passwordIcon,
      passwordIconfunction,
      ...rest
    },
    ref
  ) => {
    const [isFocused, setIsFocused] = useState(false);
    const [visible, setvisible] = useState(true);
    // Handle focus event
    const handleFocus = () => {
      setIsFocused(true);
    };

    // Handle blur event
    const handleBlur = () => {
      setIsFocused(false);
    };
    const styles = StyleSheet.create({
      container: {
        marginHorizontal: 15,
        borderWidth: 0.2,
        borderRadius: 3.5,
        height: 48,
        flexDirection: "row",
        justifyContent: "space-between",
      },
      label: {
        color: Colors.progressBarCompleted,
      },
      error: {
        color: "red",
        marginLeft: 15,
      },
      input: {
        marginVertical: 8,
        marginHorizontal: 20,
        justifyContent: "center",
        fontSize: 16,
        fontFamily: "gilroy-medium",
        height: 48,
      },
      inputValid: {},
      inputNotValid: {},
    });

    return (
      <View>
        <TextInput
          ref={ref}
          right={right}
          autoCapitalize="none"
          label={label}
          onFocus={handleFocus}
          onBlur={handleBlur}
          outlineColor={Colors.primaryGround900}
          activeOutlineColor={Colors.primaryGround900}
          underlineColor="transparent"
          activeUnderlineColor="transparent"
          underlineColorAndroid="transparent"
          placeholderTextColor={Colors.primaryGround900}
          style={[
            styles.input,
            inputStyle,
            error ? styles.inputNotValid : styles.inputValid,
            {
              borderColor: isFocused
                ? Colors.primaryGround900
                : Colors.betaInput,
            },
            { paddingVertical: secureTextEntry ? 8 : 8 },
          ]}
          {...rest}
          secureTextEntry={secureTextEntry}
        />
        {console.log(JSON.stringify(passwordIconfunction),visible)}
        {passwordIcon ? (
          <View style={{ position: "absolute", end: "10%", bottom: "28%" }}>
            <TouchableOpacity  onPress={passwordIconfunction} >
            <Ionicons
              name={
                !secureTextEntry
                  ? "eye-outline"
                  : "eye-off-outline"
              }
              size={26}
              color={Colors.primaryGround900}
            />
            </TouchableOpacity>
          </View>
        ) : (
          <></>
        )}
        {error && (
          <View style={errorContainer}>
            <RegularText
              style={[styles.error, Typography.Bodyregular, errorStyle]}
            >
              {error || "undefined"}
            </RegularText>
          </View>
        )}
      </View>
    );
  }
);

export default BetaInput;
