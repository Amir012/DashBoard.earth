import React, { useState, useCallback } from "react";
import { View, Text, Image, ImageBackground, Alert } from "react-native";
import { styles } from "./styles";
import { useRecoilValue } from "recoil";
import { LanguageData, UserInfo } from "services/state";
import { LanguageTranslation } from "utils/LanguageData";
import CustomBackButton from "screens/youScreen/components/CustomBackButton";
import Input from "components/Input";
import { TextInput } from "react-native-paper";
import Colors from "constants/Colors";
import Button from "components/Button";
import { isEmailValid } from "screens/Auth/helpers";
import { useMutation } from "@apollo/client";
import { FORGOT_PASWORD, LoginResponse } from "modules/Auth";
import LoadingButton from "components/LoadinButton";
import { apiClient2 } from "services/api";
import { SafeAreaView } from "react-native-safe-area-context";

interface Props {
  navigation: any;
}

const ResetPasswordScreen: React.FC<Props> = ({ navigation }) => {
  const data = useRecoilValue<any>(UserInfo);
  const language = useRecoilValue(LanguageData);
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState<string | undefined>(undefined);
  const [forgotPassword, { loading }] = useMutation<LoginResponse>(
    FORGOT_PASWORD,
    { client: apiClient2 }
  );

  const HandleResetPassword = useCallback(() => {
    if (!isEmailValid(email)) {
      setEmailError(
        `${LanguageTranslation("email_incorrect_format", language)}`
      );
      return;
    }
    (async () => {
      await forgotPassword({ variables: { email } }).then((res) => {
        if (res?.data?.forgotPassword === "EMAIL_NOT_FOUND") {
          Alert.alert("EMAIL_NOT_FOUND");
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
    <View style={styles.resetPasswordMain}>
      <CustomBackButton
        onPress={handleBackNavigation}
        onPressSetting={handleBackNavigation}
        containerStyle={{ marginTop: 48 }}
      />
      <Text style={styles.resetPasswordTitle}>
        {data?.getCurrentUser?.displayName
          ? `${LanguageTranslation("HEY", language)} ${
              data?.getCurrentUser?.displayName
            }`
          : null}
      </Text>
      <Text style={styles.resetPasswordHeading}>
        {LanguageTranslation("RESET_YOUR_PASSWORD", language)}
      </Text>
      <Text style={styles.resetPasswordDes}>
        {LanguageTranslation("RESET_YOUR_PASSWORD_TEXT", language)}
      </Text>
      <Input
        right={<TextInput.Icon name={"email"} color={Colors.iconGray} />}
        label={LanguageTranslation("ENTER_EMAIL", language)}
        error={emailError}
        errorStyle={{ marginLeft: 26 }}
        inputStyle={styles.inputOne}
        value={email}
        onChangeText={setEmail}
        autoFocus
        returnKeyType="next"
        textContentType="emailAddress"
        keyboardType="email-address"
        autoCapitalize="none"
      />
      {loading ? (
        <LoadingButton containerStyle={styles.loadingBtn} />
      ) : (
      <View style={{width: '100%', paddingHorizontal: 22}}>
        <Button
          onPress={HandleResetPassword}
          disabled={!email}
          labelStyle={{ color: "#FFF" }}
          label={LanguageTranslation("SEND_EMAIL", language)}
          style={styles.resetPasswordBtn}
        />
      </View>
      )}
    </View>
  );
};
export default ResetPasswordScreen;
