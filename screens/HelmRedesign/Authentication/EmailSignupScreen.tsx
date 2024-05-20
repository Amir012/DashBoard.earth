import { SafeAreaView } from "react-native";
import EmailSignup from "./components/EmailSignup";

const EmailAuthenticationScreen = () => {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <EmailSignup
        titleText="Sign up with email"
        emailInputPlaceholder="Email"
        firstNameInputPlaceholder="First Name"
        lastNameInputPlaceholder="Last Name"
        passwordInputPlaceholder="Password"
        confirmPasswordInputPlaceholder="Confirm Password"
        signupButtonText="Sign Up"
        onSingUpPress={() => {}}
        onBackPress={() => {}}
      />
    </SafeAreaView>
  );
};

export default EmailAuthenticationScreen;
