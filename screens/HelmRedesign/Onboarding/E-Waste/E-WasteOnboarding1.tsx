import { Progress } from "../Components/HeaderComponent";
import { SafeAreaView } from "react-native-safe-area-context";
import Colors from "constants/Colors";
import Fork from "../Components/Fork";

interface Props {
    navigation: any;
}

const EWasteOnbarding1: React.FC<Props> = ({ navigation }) => {
    return (
        <SafeAreaView
            style={{ flex: 1, backgroundColor: Colors.white }}
            edges={["top"]}
        >
            <Fork
                PlantStyle={true}
                headerImageSource={require('../../../../assets/images/EWaste-fork.png')}
                onBackPress={() => { }}
                titleText={"Let’s get started."}
                bodyText={"Do you have a box of old electronics (laptops, phones, batteries, cords) that you haven't figured out how to easily dispose of?"}
                noButtonText={"Yes"}
                yesButtonText={"No"}
                headerProgress={Progress.firstStep}
                PlantBasedOnboarding={true}
                onYesPress={() => { }}
                onNoButtonPress={() => { }}
            />
        </SafeAreaView>
    );
};

export default EWasteOnbarding1;
