import {
  View,
  Text,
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
import Colors from "constants/Colors";
import {
  isEmailValid,
  isNameValid,
  isPasswordValid,
} from "screens/Auth/helpers";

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

  const [emailError, setEmailError] = useState(false);
  const [firstNameError, setFirstNameError] = useState(false);
  const [lastNameError, setLastNameError] = useState(false);
  const [passwordError, setPasswordError] = useState(false);
  const [passwordConfirmError, setPasswordConfirmError] = useState(false);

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
                value={email}
                autoCapitalize="none"
                keyboardType="email-address"
                onChangeText={(text) => {
                  setEmail(text);
                  setEmailError(false);
                }}
                onValidate={(text) => {
                  setEmailError(!isEmailValid(text));
                }}
                placeholderText={emailInputPlaceholder}
                isError={emailError}
              />
            </View>
            <View style={styles.input}>
              <PrimaryInput
                value={firstName}
                onChangeText={(text) => {
                  setFirstName(text);
                  setFirstNameError(false);
                }}
                placeholderText={firstNameInputPlaceholder}
                onValidate={(text) => {
                  setFirstNameError(!isNameValid(text));
                }}
                isError={firstNameError}
              />
            </View>
            <View style={styles.input}>
              <PrimaryInput
                value={lastName}
                onChangeText={(text) => {
                  setLastName(text);
                  setLastNameError(false);
                }}
                onValidate={(text) => {
                  setLastNameError(!isNameValid(text));
                }}
                placeholderText={lastNameInputPlaceholder}
                isError={lastNameError}
              />
            </View>
            <View style={styles.input}>
              <PrimaryInput
                value={password}
                textContentType="password"
                secureTextEntry={true}
                onChangeText={(text) => {
                  setPassword(text);
                  setPasswordError(false);
                }}
                onValidate={(text) => {
                  setPasswordError(
                    !isPasswordValid(text) ||
                      (text !== confrimPassword && confrimPassword !== "")
                  );
                }}
                placeholderText={passwordInputPlaceholder}
                isError={passwordError}
              />
            </View>
            <View style={styles.input}>
              <PrimaryInput
                value={confrimPassword}
                textContentType="password"
                secureTextEntry={true}
                onValidate={(text) => {
                  setPasswordConfirmError(
                    !isPasswordValid(text) || text !== password
                  );
                }}
                onChangeText={(text) => {
                  setConfirmPassword(text);
                  setPasswordConfirmError(false);
                }}
                placeholderText={confirmPasswordInputPlaceholder}
                isError={passwordConfirmError}
              />
            </View>
            <View style={styles.errors}>
              <View>
                <Text style={styles.error}>
                  {emailError ? "Email is invalid" : ""}
                </Text>
              </View>
              <View>
                <Text style={styles.error}>
                  {passwordError ? "Password is invalid" : ""}
                </Text>
              </View>
              <View>
                <Text style={styles.error}>
                  {passwordConfirmError ? "Password does not match" : ""}
                </Text>
              </View>
              <View>
                <Text style={styles.error}>
                  {firstNameError ? "First Name is invalid" : ""}
                </Text>
              </View>
              <View>
                <Text style={styles.error}>
                  {lastNameError ? "Last Name is invalid" : ""}
                </Text>
              </View>
            </View>
          </View>
          <View style={styles.button}>
            <PrimaryButton
              onPress={() =>
                onSingUpPress(email, password, firstName, lastName, password)
              }
              titleText={signupButtonText}
              disable={
                emailError ||
                passwordError ||
                passwordConfirmError ||
                firstNameError ||
                lastNameError ||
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
  error: {
    color: Colors.milanoRed,
    fontSize: 12,
    fontWeight: "500",
    lineHeight: 16,
    fontFamily: "gilroy-medium",
  },
  errors: {
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 10,
  },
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
