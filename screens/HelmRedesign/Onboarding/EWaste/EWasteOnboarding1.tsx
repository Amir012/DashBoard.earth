import { Progress } from "../Components/HeaderComponent";
import Fork from "../Components/Fork";
import { useNavigation } from "@react-navigation/native";

interface Props {
  route: any;
}

const EWasteOnbarding1: React.FC<Props> = ({ route }) => {
  const navigation = useNavigation<any>();

  const onBackPress = () => {
    navigation.goBack();
  };

  const onYesPress = () => {
    navigation.navigate("EWasteNoOnboarding", route?.params);
  };

  const onNoPress = () => {
    navigation.navigate("EWasteYesOnboarding", route?.params);
  };

  return (
    <Fork
      PlantStyle={true}
      headerImageSource={require("../../../../assets/images/EWaste-fork.png")}
      onBackPress={onBackPress}
      titleText={"Let's get started."}
      bodyText={
        "Do you have a box of old electronics (laptops, phones, batteries, cords) that you haven't figured out how to easily dispose of?"
      }
      noButtonText={"Yes"}
      yesButtonText={"No"}
      headerProgress={Progress.firstStep}
      PlantBasedOnboarding={true}
      onYesPress={onYesPress}
      onNoButtonPress={onNoPress}
    />
  );
};

export default EWasteOnbarding1;
