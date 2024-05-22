import React from "react";
import EmailSignup from "../../../../screens/HelmRedesign/Authentication/components/EmailSignup";

export default {
  title: "HelmRedesign/Authentication",
};

export const EmailSignupStory = {
  name: "Email Signup",
  render: () => (
    <EmailSignup
      titleText="Sign up with email"
      firstNameInputPlaceholder="First Name"
      lastNameInputPlaceholder="Last Name"
      emailInputPlaceholder="Email"
      passwordInputPlaceholder="Password"
      confirmPasswordInputPlaceholder="Confirm Password"
      onSingUpPress={() => {}}
      signupButtonText="Sign Up"
    />
  ),
};
