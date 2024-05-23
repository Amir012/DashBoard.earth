import { Progress } from "../Components/HeaderComponent";
import { useNavigation } from "@react-navigation/native";
import ForkNext from "../Components/NextFork";
import { StackScreenProps } from "@react-navigation/stack";
import { OHMNavigatorParamList } from "navigation/HelmRedesign/types";

type Props = StackScreenProps<OHMNavigatorParamList, "OHMOnboarding1">;
const OHMOnbarding1: React.FC<Props> = ({ route }) => {
  const navigation = useNavigation<any>();

  const onBackPress = () => {
    navigation.goBack();
  };

  const onYesPress = () => {
    navigation.navigate("OHMOnboarding2", route?.params);
  };

  return (
    <ForkNext
      onBackPress={onBackPress}
      onNextPress={onYesPress}
      buttonText={"Continue"}
      headerProgress={Progress.firstStep}
      bodyText1="OhmConnect is a free service that rewards you for saving energy when it matters most to the grid and the environment."
      titleText="Let’s get started."
      headerImageSource={require("../../../../assets/images/Ohm3.png")}
    />
  );
};

export default OHMOnbarding1;
