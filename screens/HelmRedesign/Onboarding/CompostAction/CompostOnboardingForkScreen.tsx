import { LanguageData } from "services/state";
import Fork from "../Components/Fork";
import { Progress } from "../Components/HeaderComponent";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue } from "recoil";
import { SafeAreaView } from "react-native-safe-area-context";
import Colors from "constants/Colors";

interface Props {
  navigation: any;
}

const CompostOnboardingForkScreen: React.FC<Props> = ({ navigation }) => {
  const language = useRecoilValue(LanguageData);
  const onBackPress = () => {
    navigation.goBack();
  };
  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: Colors.white }}
      edges={["top"]}
    >
      <Fork
        onBackPress={onBackPress}
        titleText={LanguageTranslation("FORK_HEADER", language)}
        bodyText={LanguageTranslation("FORK_BODY", language)}
        noButtonText={LanguageTranslation("FORK_ANSWER_1", language)}
        yesButtonText={LanguageTranslation("FORK_ANSWER_2", language)}
        notSureButtonText={LanguageTranslation("FORK_ANSWER_3", language)}
        onYesPress={()=>{}}
        onNoButtonPress={()=>{}}
        onNoSurePress={()=>{}}
        headerProgress={Progress.firstStep}
        headerImageSource={require("../../assets/images/Fork_Image.png")}
      />
    </SafeAreaView>
  );
};

export default CompostOnboardingForkScreen;
