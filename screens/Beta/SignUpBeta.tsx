import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  KeyboardAvoidingView,
  View,
  Text,
  TouchableOpacity,
  Platform,
} from "react-native";
import Colors from "constants/Colors";
import Button from "components/Button";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRecoilValue } from "recoil";
import Typography from "constants/Typography";
import { LanguageTranslation } from "utils/LanguageData";
import LoadingButton from "components/LoadinButton";
import { styles } from "./styles";
import BackIcon from "../../assets/svg/BackIconBeta.svg";
import {
  isEmailValid,
  isPasswordValid,
  isNameValid,
} from "../Auth/helpers";
import {
  LanguageData,
} from "../../services/state";
import BetaInput from "components/BetaInput";
interface Props {
  navigation: any;
  route: any;
}

const SignUpBeta: React.FC<Props> = ({ navigation, route }) => {
  const language = useRecoilValue(LanguageData);
  const passwordRef = useRef<HTMLButtonElement>(null);
  const passwordConfirmRef = useRef<HTMLButtonElement>(null);
  const [email, setEmail] = useState("sa4441028@gmail.com");
  const [password, setPassword] = useState("aassddff");
  const [emailError, setEmailError] = useState<string | undefined>(undefined);
  const [passwordError, setPasswordError] = useState<string | undefined>(
    undefined
  );
  const firstNameRef = useRef<HTMLButtonElement>(null);
  const emailNameRef = useRef<HTMLButtonElement>(null);
  const [firstName, setFirstName] = useState("Amir");
  const [loading, setLoading] = useState(false);
  const [disable, setDisable] = useState(false);
  const [firstNameError, setFirstNameError] = useState<string | undefined>(
    undefined
  );


  useEffect(() => {
    setItemForSignUp();
  }, []);

  const setItemForSignUp = async () => {
    await AsyncStorage.setItem("SignUp", "true");
  };

  useEffect(() => {
    const notFilled=
      password?.length === 0 ||
      email?.length === 0 ||
      firstName?.length === 0
    setDisable(notFilled);
  }, [password, email, firstName,]);

  const handleNext = useCallback(() => {
    if (!isNameValid(firstName)) {
      setFirstNameError("Name is too long");
      return;
    }
    if (!isEmailValid(email)) {
      setEmailError(
        `${LanguageTranslation("email_incorrect_format", language)}`
      );
      return;
    }
    if (!isPasswordValid(password)) {
      setPasswordError("Password is to short");
      return;
    }
    setLoading(true);
    navigation.navigate("CompostRoot");
  }, [email, password]);

  useEffect(() => {
    if (emailError) setEmailError(undefined);
    if (firstNameError) setFirstNameError(undefined);
    if (passwordError) setPasswordError(undefined);
  }, [email, firstName, password]);



  return (
    <View style={styles.main_container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
          <View style={{ marginTop: "10%", flexDirection: "row" }}>
            <View style={{ paddingHorizontal: 10 }}>
              <TouchableOpacity
                style={styles.back_button_touch}
                onPress={() => navigation.goBack()}
              >
                <BackIcon />
              </TouchableOpacity>
            </View>
          </View>
          <Text style={styles.LaSignupTitle}>
            {LanguageTranslation("SIGN_UP_EMAIL", language)}
          </Text>
          <View style={{ paddingVertical: 10 }}>
            <BetaInput
              errorContainer={{ marginLeft: 11 }}
              placeholder={LanguageTranslation("SIGN_UP_ENTER_EMAIL", language)}
              error={emailError}
              inputStyle={styles.InputField}
              outlineProp={Colors.boldGreenGround}
              colorProp={Colors.boldGreenGround}
              value={email}
              ref={emailNameRef}
              onChangeText={setEmail}
              autoFocus
              returnKeyType="next"
              onSubmitEditing={() => firstNameRef?.current?.focus()}
              textContentType="emailAddress"
              keyboardType="email-address"
              autoCapitalize="none"
            />
            <BetaInput
              errorContainer={{ marginLeft: 11 }}
              placeholder={LanguageTranslation("SIGN_UP_NAME", language)}
              error={firstNameError}
              outlineProp={Colors.boldGreenGround}
              colorProp={Colors.boldGreenGround}
              value={firstName}
              inputStyle={styles.InputField}
              onChangeText={setFirstName}
              returnKeyType="next"
              onSubmitEditing={() => firstNameRef?.current?.focus()}
              textContentType="givenName"
            />
            <BetaInput
              errorContainer={{ marginLeft: 11 }}
              inputStyle={styles.InputField}
              ref={passwordRef}
              placeholder={LanguageTranslation("SIGN_UP_PASSWORD", language)}
              error={passwordError}
              outlineProp={Colors.boldGreenGround}
              colorProp={Colors.boldGreenGround}
              value={password}
              onChangeText={setPassword}
              returnKeyType="next"
              onSubmitEditing={() => passwordConfirmRef?.current?.focus()}
              secureTextEntry={true}
              textContentType="password"
            />
          </View>
          <Text style={{ marginHorizontal: 15 }} />
         <View style={{flex:1}}>
         {loading ? (
            // <LoadingButton containerStyle={styles.LaSignupButton} />
            <></>
          ) : (
            <Button
              style={styles.LaSignupButton}
              labelStyle={[styles.LaSignupButtonText, Typography.ButtonCopy]}
              type="primary"
              label={LanguageTranslation("CREATE_AN_ACCOUNT_AGREE_TO_TERMS", language)}
              onPress={handleNext}
              disabled={disable}
            />
          )}
         </View>
      </KeyboardAvoidingView>
    </View>
  );
};
export default SignUpBeta;