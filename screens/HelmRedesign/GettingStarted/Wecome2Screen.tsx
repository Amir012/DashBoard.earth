import { useNavigation } from "@react-navigation/native";
import Welcome2 from "./components/Welcome2";
import { SafeAreaView } from "react-native";

const Welcome2Screen = () => {
  const navigation = useNavigation<any>();

  const onContinue = () => {
    navigation.navigate("ChooseAuthentication");
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Welcome2
        badgeValue2="7"
        titleText="Earn tickets with each action you take."
        subTitleText="Every ticket gives you another chance to win weekly prizes."
        continueButtonText="Continue"
        onContinue={onContinue}
      />
    </SafeAreaView>
  );
};

export default Welcome2Screen;
