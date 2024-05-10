import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  View,
  Alert,
} from "react-native";
import { useMutation } from "@apollo/client";
import Header from "components/Header";
import RegularText from "components/RegularText";
import Colors from "constants/Colors";
import Screen from "components/Screen";
import Button from "components/Button";
import Input from "components/Input";
import { LoginResponse } from "modules/Auth";
import { FORGOT_PASSWORD } from "modules2/Auth/mutations";
import { isEmailValid } from "./helpers";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue } from "recoil";
import { LanguageData } from "services/state";
import LoadingButton from "components/LoadinButton";
import { styles } from "./styles";
import { apiClient2 } from "services/api";

interface Props {
  navigation: any;
}

const ForgotPasswordScreen: React.FC<Props> = ({ navigation }) => {
  const language = useRecoilValue(LanguageData);
  const passwordRef = useRef<HTMLHeadingElement>(null);
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState<string | undefined>(undefined);

  const [forgotPassword, { loading }] = useMutation<LoginResponse>(
    FORGOT_PASSWORD,
    {
      client: apiClient2,
    }
  );
  const notFilled = email.length === 0;
  const handleNext = useCallback(() => {
    if (!isEmailValid(email)) {
      setEmailError(
        `${LanguageTranslation("email_incorrect_format", language)}`
      );
      return;
    }
    (async () => {
      await forgotPassword({ variables: { email } }).then((res) => {
        if (res?.data?.forgotPassword === "EMAIL_NOT_FOUND") {
          Alert.alert("Email Not Found");
        } else {
          navigation.navigate("SendEmail");
        }
      });
    })();
  }, [email]);

  useEffect(() => {
    if (emailError) setEmailError(undefined);
  }, [email]);

  return (
    <Screen style={styles.SignIncontainer}>
      <SafeAreaView style={styles.SignIncontainer}>
        <Header
          titleStyle={{ color: Colors.black }}
          showBackButton
          title="DASHBOARD.EARTH"
        />
        <KeyboardAvoidingView
          style={styles.screen}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.forgotScrollViewContainer}
            keyboardShouldPersistTaps="handled"
            bounces={false}
          >
            <RegularText style={styles.forgotTitle}>
              Please enter your email address and we will send you an email to
              reset your password
            </RegularText>

            <Input
              error={emailError}
              style={styles.forgotInput}
              label={LanguageTranslation("EMAIL_ADDRESS", language)}
              value={email}
              inputStyle={{ color: Colors.black }}
              onChangeText={setEmail}
              autoFocus
              returnKeyType="next"
              colorProp={Colors.boldGreenGround}
              outlineProp={Colors.boldGreenGround}
              onSubmitEditing={() => passwordRef.current?.focus()}
              textContentType="emailAddress"
              keyboardType="email-address"
              autoCapitalize="none"
            />
            {loading ? (
              <LoadingButton containerStyle={styles.forgotButton} />
            ) : (
              <Button
                style={styles.forgotButton}
                label={LanguageTranslation("SEND_EMAIL", language)}
                onPress={handleNext}
                disabled={notFilled}
              />
            )}
            <View />
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Screen>
  );
};
export default ForgotPasswordScreen;
