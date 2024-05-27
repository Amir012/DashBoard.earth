import {
  View,
  Text,
  KeyboardAvoidingView,
  TouchableOpacity,
  Platform,
  StyleSheet,
} from "react-native";
import BackArrow from "../../../../assets/svg/BackArrow.svg";
import PrimaryIconButton from "../../components/PrimaryIconButton";
import Apple2 from "../../../../assets/svg/Apple2.svg";
import Google2 from "../../../../assets/svg/Google2.svg";
import Facebook2 from "../../../../assets/svg/Facebook2.svg";
import PrimaryButton from "../../../../components/PrimaryButton";
import { useState } from "react";
import { ScrollView } from "native-base";
import PrimaryInput from "components/PrimaryInput";
import { isEmailValid } from "screens/Auth/helpers";
import Colors from "constants/Colors";

interface Props {
  titleText: string;
  subTitleText: string;
  appleLoginText: string;
  onSelectAppleLogin: () => void;
  googleLoginText: string;
  onSelectGoogleLogin: () => void;
  facebookLoginText: string;
  onSelectFacebookLogin: () => void;
  forgotYourPasswordText: string;
  onGetStartedPress: (email: string, password: string) => void;
  getStartedText: string;
  emailInputPlaceholder: string;
  passwordInputPlaceholder: string;
  appleLoading: boolean;
  googleLoading: boolean;
  facebookLoading: boolean;
  onForgotPassword: () => void;
  onBackPress: () => void;
}

const EmailAuthentication = ({
  titleText,
  subTitleText,
  appleLoginText,
  onSelectAppleLogin,
  googleLoginText,
  onSelectGoogleLogin,
  facebookLoginText,
  onSelectFacebookLogin,
  forgotYourPasswordText,
  onGetStartedPress,
  getStartedText,
  emailInputPlaceholder,
  passwordInputPlaceholder,
  appleLoading,
  googleLoading,
  facebookLoading,
  onForgotPassword,
  onBackPress,
}: Props) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState(false);

  return (
    <View style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardView}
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
              <View style={styles.subTitle}>
                <Text style={styles.subTitleText}>{subTitleText}</Text>
              </View>
            </View>
            <View>
              <View>
                <PrimaryIconButton
                  disable={appleLoading}
                  titleText={appleLoginText}
                  onPress={onSelectAppleLogin}
                  icon={<Apple2 />}
                />
              </View>
              <View style={styles.button}>
                <PrimaryIconButton
                  disable={googleLoading}
                  titleText={googleLoginText}
                  onPress={onSelectGoogleLogin}
                  icon={<Google2 />}
                />
              </View>
              <View style={styles.button}>
                <PrimaryIconButton
                  disable={facebookLoading}
                  titleText={facebookLoginText}
                  onPress={onSelectFacebookLogin}
                  icon={<Facebook2 />}
                />
              </View>
            </View>
            <View style={styles.separator}>
              <View style={styles.separatorLine} />
              <View style={styles.separatorOr}>
                <Text style={styles.separatorOrText}>Or</Text>
              </View>
            </View>
            <View style={styles.input}>
              <PrimaryInput
                value={email}
                onChangeText={(text) => {
                  setEmail(text);
                  setEmailError(false);
                }}
                onValidate={(text) => {
                  setEmailError(!isEmailValid(text));
                }}
                placeholderText={emailInputPlaceholder}
                isError={emailError}
                textContentType="emailAddress"
                autoCapitalize={"none"}
              />
            </View>
            <View style={styles.input}>
              <PrimaryInput
                value={password}
                onChangeText={setPassword}
                placeholderText={passwordInputPlaceholder}
                isError={false}
                textContentType="password"
                secureTextEntry={true}
              />
            </View>
            <View style={styles.forgotPassword}>
              <TouchableOpacity onPress={onForgotPassword}>
                <Text style={styles.forgotPasswordText}>
                  {forgotYourPasswordText}
                </Text>
              </TouchableOpacity>
            </View>
            <View
              style={styles.errors}
            >
              <View>
                <Text
                  style={styles.error}
                >
                  {emailError ? "Email is invalid" : ""}
                </Text>
              </View>
            </View>
          </View>
          <View style={styles.getStartedButton}>
            <PrimaryButton
              onPress={() => onGetStartedPress(email, password)}
              titleText={getStartedText}
              disable={email === "" || !isEmailValid(email) || password === ""}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

export default EmailAuthentication;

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
  scroll: {
    flexGrow: 1,
  },
  keyboardView: {
    flex: 1,
  },
  getStartedButton: {
    paddingVertical: 10,
    width: "100%",
    height: 78,
  },
  forgotPasswordText: {
    textDecorationLine: "underline",
    fontSize: 12,
    fontWeight: "500",
    lineHeight: 16,
    fontFamily: "gilroy-medium",
  },
  forgotPassword: {
    paddingTop: 10,
  },
  inputField: {
    height: 48,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "rgba(37,56,55,0.32)",
    paddingHorizontal: 16,
  },
  input: {
    paddingTop: 20,
  },
  separatorOrText: {
    fontFamily: "gilroy-medium",
    fontSize: 18,
    fontWeight: "800",
    lineHeight: 25,
    backgroundColor: "#F2F1EF",
    paddingHorizontal: 20,
  },
  separatorOr: {
    position: "absolute",
    top: 20,
    alignItems: "center",
    width: "100%",
  },
  separatorLine: {
    borderTopWidth: 1,
    borderColor: "#D9D9D9",
    width: "100%",
  },
  separator: {
    paddingTop: 30,
    paddingBottom: 20,
  },
  button: {
    paddingTop: 8,
  },
  subTitleText: {
    fontFamily: "gilroy-semibold",
    fontSize: 18,
    fontWeight: "600",
    lineHeight: 25,
  },
  subTitle: {
    paddingTop: 6,
  },
  titleText: {
    fontFamily: "gilroy-extrabold",
    fontSize: 28,
    fontWeight: "800",
    lineHeight: 30,
  },
  title: {
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 30,
  },
  topBar: {
    flexDirection: "row",
    paddingTop: 7,
    paddingBottom: 13,
  },
  topSection: {
    flex: 1,
  },
  container: {
    backgroundColor: "#F2F1EF",
    paddingHorizontal: 18,
    flex: 1,
  },
});
