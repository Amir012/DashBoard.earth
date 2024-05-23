import {
  View,
  Text,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import PrimaryButton from "../../components/PrimaryButton";
import BackArrow from "../../../../assets/svg/BackArrow.svg";
import { useState } from "react";
import PrimaryInput from "components/PrimaryInput";

interface Props {
  titleText: string;
  emailInputPlaceholder: string;
  firstNameInputPlaceholder: string;
  lastNameInputPlaceholder: string;
  passwordInputPlaceholder: string;
  confirmPasswordInputPlaceholder: string;
  signupButtonText: string;
  firstNameError: boolean;
  lastNameError: boolean;
  emailError: boolean;
  passwordError: boolean;
  passwordConfirmError: boolean;
  onSingUpPress: (
    email: string,
    password: string,
    firstName: string,
    lastName: string,
    confirmPassword: string
  ) => void;
  onBackPress: () => void;
}

const EmailSignup = ({
  titleText,
  emailInputPlaceholder,
  firstNameInputPlaceholder,
  lastNameInputPlaceholder,
  passwordInputPlaceholder,
  confirmPasswordInputPlaceholder,
  signupButtonText,
  firstNameError,
  lastNameError,
  emailError,
  passwordError,
  passwordConfirmError,
  onSingUpPress,
  onBackPress,
}: Props) => {
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [password, setPassword] = useState("");
  const [confrimPassword, setConfirmPassword] = useState("");

  return (
    <View style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.container}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
          <View style={styles.topSection}>
            <View style={styles.topBar}>
              <TouchableOpacity onPress={onBackPress}>
                <BackArrow />
              </TouchableOpacity>
            </View>
            <View style={styles.title}>
              <Text style={styles.titleText}>{titleText}</Text>
            </View>
            <View style={styles.topInput}>
              <PrimaryInput
                autoCapitalize="none"
                keyboardType="email-address"
                onChangeText={setEmail}
                placeholderText={emailInputPlaceholder}
                isError={emailError}
              />
            </View>
            <View style={styles.input}>
              <PrimaryInput
                onChangeText={setFirstName}
                placeholderText={firstNameInputPlaceholder}
                isError={firstNameError}
              />
            </View>
            <View style={styles.input}>
              <PrimaryInput
                onChangeText={setLastName}
                placeholderText={lastNameInputPlaceholder}
                isError={lastNameError}
              />
            </View>
            <View style={styles.input}>
              <PrimaryInput
                textContentType="password"
                secureTextEntry={true}
                onChangeText={setPassword}
                placeholderText={passwordInputPlaceholder}
                isError={passwordError}
              />
            </View>
            <View style={styles.input}>
              <PrimaryInput
                textContentType="password"
                secureTextEntry={true}
                onChangeText={setConfirmPassword}
                placeholderText={confirmPasswordInputPlaceholder}
                isError={passwordConfirmError}
              />
            </View>
          </View>
          <View style={styles.button}>
            <PrimaryButton
              onPress={() =>
                onSingUpPress(email, password, firstName, lastName, password)
              }
              titleText={signupButtonText}
              disable={
                email === "" ||
                password === "" ||
                firstName === "" ||
                lastName === "" ||
                confrimPassword === "" ||
                password !== confrimPassword
              }
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

export default EmailSignup;

const styles = StyleSheet.create({
  button: {
    paddingVertical: 16,
  },
  input: {
    paddingTop: 16,
  },
  topInput: {
    paddingTop: 25,
  },
  title: {
    paddingTop: 37,
  },
  topSection: {
    flex: 1,
  },
  titleText: {
    fontFamily: "gilroy-extrabold",
    fontSize: 28,
    fontWeight: "800",
    lineHeight: 30,
  },
  inputField: {
    height: 48,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "rgba(37,56,55,0.32)",
    paddingHorizontal: 16,
  },
  topBar: {
    flexDirection: "row",
    paddingTop: 7,
    paddingBottom: 13,
  },
  container: {
    backgroundColor: "#F2F1EF",
    paddingHorizontal: 18,
    flex: 1,
  },
  scroll: {
    flexGrow: 1,
  },
});
