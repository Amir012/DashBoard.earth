import Colors from "constants/Colors";
import { useState } from "react";
import { TextInput, StyleSheet } from "react-native";

interface Props {
  onChangeText: (text: string) => void;
  value: string;
  placeholderText: string;
  isError: boolean;
  textContentType?: any;
  secureTextEntry?: boolean;
  keyboardType?: any;
  autoCapitalize?: any;
  onValidate?: (text: string) => void;
}

const PrimaryInput = ({
  onChangeText,
  value,
  placeholderText,
  isError,
  textContentType,
  secureTextEntry,
  keyboardType,
  autoCapitalize,
  onValidate,
}: Props) => {
  const [inputSelected, setInputSelected] = useState(false);

  let inputStyle = {};
  if (isError) {
    inputStyle = { borderColor: Colors.accentCoral, color: Colors.accentCoral };
  } else if (inputSelected) {
    inputStyle = { borderColor: Colors.primaryGround900 };
  }

  return (
    <TextInput
      autoCapitalize={autoCapitalize}
      textContentType={textContentType}
      returnKeyType="next"
      secureTextEntry={secureTextEntry}
      keyboardType={keyboardType}
      value={value}
      onBlur={() => {
         setInputSelected(false);
         onValidate?.(value);
      }}
      onFocus={() => setInputSelected(true)}
      onChangeText={onChangeText}
      placeholder={placeholderText}
      style={[styles.inputField, inputStyle]}
      placeholderTextColor={Colors.primaryGround900}
    />
  );
};

const styles = StyleSheet.create({
  inputField: {
    height: 48,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "rgba(37,56,55,0.32)",
    paddingHorizontal: 16,
    color: Colors.black,
  },
});

export default PrimaryInput;
