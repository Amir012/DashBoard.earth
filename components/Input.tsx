import React from "react";
import {
  View,
  StyleSheet,
  StyleProp,
  ViewStyle,
  TextInputProps,
  TextStyle,
} from "react-native";
import Colors from "constants/Colors";
import RegularText from "./RegularText";
import Typography from "constants/Typography";
import { TextInput } from "react-native-paper";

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
}

const Input: React.FC<Props> = React.forwardRef<TextInput, Props>(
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
      ...rest
    },
    ref
  ) => {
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
        marginTop: 2,
      },
      input: {
        marginVertical: 8,
        marginHorizontal: 15,
        height: 55,
      },
      inputValid: {},
      inputNotValid: {},
    });

    return (
      <View>
        <TextInput
          ref={ref}
          right={right}
          mode="outlined"
          autoCapitalize="none"
          label={label}
          outlineColor={outlineProp ? outlineProp : Colors.iconGray}
          activeOutlineColor={colorProp ? colorProp : Colors.boldBlue}
          underlineColor="transparent"
          activeUnderlineColor="transparent"
          underlineColorAndroid="transparent"
          placeholderTextColor={Colors.primaryGround900}
          style={[
            styles.input,
            Typography.BodyregularEmptyState_input,
            inputStyle,
            error ? styles.inputNotValid : styles.inputValid,
          ]}
          theme={{
            colors: {
              primary: Colors.lightGreen,
              text: textColorProp ? textColorProp : Colors.primaryGround900,
              background: Colors.warmNeutralGround,
              placeholder: colorProp ? Colors.primaryGround900 : Colors.boldBlue,
            },
          }}
          {...rest}
        />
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

export default Input;
