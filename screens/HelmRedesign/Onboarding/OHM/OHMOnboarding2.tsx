import { Progress } from "../Components/HeaderComponent";
import { useNavigation } from "@react-navigation/native";
import ForkNext from "../Components/NextFork";
import { OHMNavigatorParamList } from "navigation/HelmRedesign/types";
import { StackScreenProps } from "@react-navigation/stack";

type Props = StackScreenProps<OHMNavigatorParamList, "OHMOnboarding2">;
const OHMOnbarding2: React.FC<Props> = ({ route }) => {
  const navigation = useNavigation<any>();

  const onBackPress = () => {
    navigation.goBack();
  };

  const onYesPress = () => {
    navigation.navigate("OHMOnboarding3", route?.params);
  };

  return (
    <ForkNext
      onBackPress={onBackPress}
      onNextPress={onYesPress}
      buttonText={"Continue"}
      headerProgress={Progress.fourthStep}
      bodyText1="Link your SCE or SDG&E account so that OhmConnect can help you reduce your energy usage through alerts and smart home integrations during peak hours."
      titleText="How it works"
      headerImageSource={require("../../../../assets/images/Ohm2.png")}
    />
  );
};

export default OHMOnbarding2;
