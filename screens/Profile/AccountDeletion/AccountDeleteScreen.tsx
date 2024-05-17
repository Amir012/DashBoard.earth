import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import BackBold from "assets/svg/BackBold.svg";
import { styles } from "./styles";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue } from "recoil";
import { LanguageData, UserInfo } from "services/state";
import Colors from "constants/Colors";
import Button from "components/Button";
import BetaInput from "components/BetaInput";

interface Props {
  navigation: any;
}

const AccountDeletionScreen: React.FC<Props> = ({ navigation }) => {
  const data = useRecoilValue<any>(UserInfo);
  const email = data?.getCurrentUser?.emailsByOwnerId?.nodes[0]?.email;
  const language = useRecoilValue(LanguageData);

  const handleBack = () => {
    navigation.goBack();
  };

  const handleSubmit = () => {
    navigation.navigate("DeleteQueryScreen");
  };

  return (
    <View style={styles.main}>
      <TouchableOpacity style={styles.backBtn} onPress={handleBack}>
        <BackBold width={18} />
      </TouchableOpacity>
      <Text style={styles.title}>
        {LanguageTranslation("Settings", language) ?? "Settings"}
      </Text>
      <BetaInput
        placeholder={LanguageTranslation("EMAIL", language) ?? "Email"}
        inputStyle={styles.input}
        outlineProp={Colors.primaryGround900}
        colorProp={Colors.primaryGround900}
        value={email}
        editable={false}
        returnKeyType="next"
        textContentType="emailAddress"
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <Button
        style={styles.btn}
        labelStyle={{ color: "#FFFF" }}
        onPress={handleSubmit}
        label={
          LanguageTranslation("DELETE_ACCOUNT", language) ?? "Delete Account"
        }
      />
    </View>
  );
};
export default AccountDeletionScreen;
