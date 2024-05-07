import React from "react";
import {
  View,
  StyleSheet,
  StyleProp,
  ViewStyle,
  TextInputProps,
  TextStyle,
  TextInput as NativeTextInput,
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
  label?: any;
  colorProp?: any;
  textColorProp?: any;
  outlineProp?: any;
  errorStyle?: any;
  underline?: any;
  errorContainer?: any;
  selectionColor?: string;
  cursorColor?: string;
}

const Input = React.forwardRef<NativeTextInput, Props>(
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
              placeholder: colorProp
                ? Colors.primaryGround900
                : Colors.boldBlue,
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
