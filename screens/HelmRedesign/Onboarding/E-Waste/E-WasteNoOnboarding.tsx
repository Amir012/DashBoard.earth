import { Progress } from "../Components/HeaderComponent";
import { SafeAreaView } from "react-native-safe-area-context";
import Colors from "constants/Colors";
import ForkNext from "../Components/NextFork";

interface Props {
    navigation: any;
}

const EWasteNoOnbarding: React.FC<Props> = ({ navigation }) => {
    return (
        <SafeAreaView
            style={{ flex: 1, backgroundColor: Colors.white }}
            edges={["top"]}
        >
            <ForkNext
                onBackPress={() => { }}
                onNextPress={() => { }}
                ButtonText={"Continue"}
                headerProgress={Progress.fifthStep}
                bodyText1="Keeping electronics out of the landfill prevents toxic materials from leaching into the environment."
                bodyText2="Next time you have any piled up, we'll help you find the right place to drop off your e-waste and earn rewards."
                headerImageSource={require("../../../../assets/images/EWaste-fork1.png")}
            />
        </SafeAreaView>
    );
};

export default EWasteNoOnbarding;
