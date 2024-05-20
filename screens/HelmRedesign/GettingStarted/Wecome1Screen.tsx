import { useNavigation } from "@react-navigation/native";
import Welcome1 from "./components/Welcome1";
import { SafeAreaView } from "react-native";

const Welcome1Screen = () => {
  const navigation = useNavigation<any>();

  const onContinue = () => {
    navigation.navigate("Welcome2");
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Welcome1
        firstDescriptionText="Take climate action"
        secondDescriptionText="See your impact"
        thridDescriptionText="Win prizes"
        continueButtonText="Continue"
        onContinue={onContinue}
      />
    </SafeAreaView>
  );
};

export default Welcome1Screen;
