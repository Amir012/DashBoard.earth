import {
  View,
  Text,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import PrimaryButton from "../../components/PrimaryButton";
import BackArrow from "../../../../assets/svg/BackArrow.svg";
import { useState } from "react";

interface Props {
  titleText: string;
  emailInputPlaceholder: string;
  firstNameInputPlaceholder: string;
  lastNameInputPlaceholder: string;
  passwordInputPlaceholder: string;
  confirmPasswordInputPlaceholder: string;
  signupButtonText: string;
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
  onSingUpPress,
  onBackPress,
}: Props) => {
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [password, setPassword] = useState("");
  const [confrimPassword, setConfirmPassword] = useState("");
  const [emailInputSelected, setEmailInputSelected] = useState(false);
  const [passwordInputSelected, setPasswordInputSelected] = useState(false);
  const [firstNameInputSelected, setFirstNameInputSelected] = useState(false);
  const [lastNameInputSelected, setLastNameInputSelected] = useState(false);
  const [confirmPasswordInputSelected, setConfirmPasswordInputSelected] =
    useState(false);

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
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
          <TextInput
            autoCapitalize="none"
            keyboardType="email-address"
            onChangeText={setEmail}
            placeholder={emailInputPlaceholder}
            onBlur={() => setEmailInputSelected(false)}
            onFocus={() => setEmailInputSelected(true)}
            style={[
              styles.inputField,
              emailInputSelected ? { borderColor: "#253837" } : {},
            ]}
          />
        </View>
        <View style={styles.input}>
          <TextInput
            onChangeText={setFirstName}
            placeholder={firstNameInputPlaceholder}
            onBlur={() => setFirstNameInputSelected(false)}
            onFocus={() => setFirstNameInputSelected(true)}
            style={[
              styles.inputField,
              firstNameInputSelected ? { borderColor: "#253837" } : {},
            ]}
          />
        </View>
        <View style={styles.input}>
          <TextInput
            onChangeText={setLastName}
            placeholder={lastNameInputPlaceholder}
            onBlur={() => setLastNameInputSelected(false)}
            onFocus={() => setLastNameInputSelected(true)}
            style={[
              styles.inputField,
              lastNameInputSelected ? { borderColor: "#253837" } : {},
            ]}
          />
        </View>
        <View style={styles.input}>
          <TextInput
            textContentType="password"
            returnKeyType="next"
            secureTextEntry={true}
            onChangeText={setPassword}
            placeholder={passwordInputPlaceholder}
            onBlur={() => setPasswordInputSelected(false)}
            onFocus={() => setPasswordInputSelected(true)}
            style={[
              styles.inputField,
              passwordInputSelected ? { borderColor: "#253837" } : {},
            ]}
          />
        </View>
        <View style={styles.input}>
          <TextInput
            textContentType="password"
            returnKeyType="next"
            secureTextEntry={true}
            onChangeText={setConfirmPassword}
            placeholder={confirmPasswordInputPlaceholder}
            onBlur={() => setConfirmPasswordInputSelected(false)}
            onFocus={() => setConfirmPasswordInputSelected(true)}
            style={[
              styles.inputField,
              confirmPasswordInputSelected ? { borderColor: "#253837" } : {},
            ]}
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
    </KeyboardAvoidingView>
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
  container: {
    flex: 1,
    paddingHorizontal: 16,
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
});
