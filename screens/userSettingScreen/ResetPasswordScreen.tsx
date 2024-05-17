import React, { useState, useCallback } from "react";
import { View, Text, Alert, TextInput } from "react-native";
import { styles } from "./styles";
import { useRecoilValue } from "recoil";
import { LanguageData } from "services/state";
import { LanguageTranslation } from "utils/LanguageData";
import CustomBackButton from "screens/youScreen/components/CustomBackButton";
import Button from "components/Button";
import { isEmailValid } from "screens/Auth/helpers";
import { useMutation } from "@apollo/client";
import { LoginResponse } from "modules/Auth";
import { FORGOT_PASSWORD } from "modules2/Auth";
import LoadingButton from "components/LoadinButton";
import { apiClient2 } from "services/api";
import { SafeAreaView } from "react-native-safe-area-context";
import RegularText from "components/RegularText";
import Typography from "constants/Typography";

interface Props {
  navigation: any;
}

const ResetPasswordScreen: React.FC<Props> = ({ navigation }) => {
  const language = useRecoilValue(LanguageData);
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState<string | undefined>(undefined);
  const [forgotPassword, { loading }] = useMutation<LoginResponse>(
    FORGOT_PASSWORD,
    { client: apiClient2 }
  );

  const HandleResetPassword = useCallback(() => {
    if (!isEmailValid(email)) {
      setEmailError(
        `${
          LanguageTranslation("email_incorrect_format", language) ??
          "Email is not valid"
        }`
      );
      return;
    }
    (async () => {
      await forgotPassword({ variables: { email } }).then((res) => {
        if (res?.data?.forgotPassword === "EMAIL_NOT_FOUND") {
          Alert.alert("Email Not Found");
        } else {
          alert("link in email goes to website for pasword update");
          navigation.goBack();
        }
      });
    })();
  }, [email]);

  const handleBackNavigation = () => {
    navigation.goBack();
  };
  return (
    <SafeAreaView style={styles.resetPasswordMain}>
      <CustomBackButton
        onPress={handleBackNavigation}
        onPressSetting={handleBackNavigation}
      />
      <View
        style={{
          alignItems: "center",
          paddingHorizontal: 35,
          paddingBottom: 20,
        }}
      >
        <Text style={styles.resetPasswordHeading}>
          {LanguageTranslation("RESET_YOUR_PASSWORD", language) ??
            "Reset Password"}
        </Text>
        <Text style={styles.resetPasswordDes}>
          {LanguageTranslation("RESET_YOUR_PASSWORD_TEXT", language) ??
            "Enter your email address below to reset your password"}
        </Text>
      </View>
      <View style={{ paddingHorizontal: 25, paddingTop: 10 }}>
        <Text
          style={{
            fontFamily: "gilroy-extrabold",
            fontSize: 20,
            fontWeight: "900",
            color: "#22302F",
            lineHeight: 22,
          }}
        >
          {LanguageTranslation("ENTER_EMAIL", language) ?? "Enter Email"}
        </Text>
        <View style={{ width: "100%", paddingTop: 15 }}>
          <TextInput
            value={email}
            returnKeyType="next"
            textContentType="emailAddress"
            keyboardType="email-address"
            autoCapitalize="none"
            style={{
              color: "#525D5C",
              fontFamily: "gilroy-medium",
              fontSize: 16,
              fontWeight: "500",
              lineHeight: 17,
              borderWidth: 1,
              borderRadius: 8,
              height: 48,
              padding: 15,
              borderColor: "rgba(37, 56, 55, 0.30)",
            }}
            onChangeText={setEmail}
          />
          {emailError && (
            <View style={{ marginTop: 8 }}>
              <RegularText
                style={[
                  {
                    color: "red",
                    marginLeft: 15,
                  },
                  Typography.Bodyregular,
                ]}
              >
                {emailError || "Email is not valid"}
              </RegularText>
            </View>
          )}
        </View>
      </View>
      {loading ? (
        <LoadingButton containerStyle={styles.loadingBtn} />
      ) : (
        <View style={{ width: "100%", paddingHorizontal: 18 }}>
          <Button
            onPress={HandleResetPassword}
            disabled={!email}
            labelStyle={{ color: "#FFF" }}
            label={LanguageTranslation("SEND_EMAIL", language) ?? "Send Email"}
            style={styles.resetPasswordBtn}
          />
        </View>
      )}
    </SafeAreaView>
  );
};
export default ResetPasswordScreen;
