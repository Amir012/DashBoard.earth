import { Progress } from "../Components/HeaderComponent";
import { SafeAreaView } from "react-native-safe-area-context";
import Colors from "constants/Colors";
import ForkNext from "../Components/NextFork";

interface Props {
    navigation: any;
}

const EWasteYesOnbarding: React.FC<Props> = ({ navigation }) => {
    return (
        <SafeAreaView
            style={{ flex: 1, backgroundColor: Colors.white }}
            edges={["top"]}
        >
            <ForkNext
                onBackPress={() => { }}
                onNextPress={() => { }}
                ButtonText={"Continue"}
                headerProgress={Progress.fourthStep}
                bodyText1="Great! You’re helping LA County when you keep electronics out of the landfill and prevent toxic materials from leaching into the environment"
                bodyText2="Let’s find a good place to drop off your e-waste and earn sprouts!"
                headerImageSource={require("../../../../assets/images/EWaste-fork1.png")}
            />
        </SafeAreaView>
    );
};

export default EWasteYesOnbarding;
