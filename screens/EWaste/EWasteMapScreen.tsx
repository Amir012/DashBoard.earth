import { SafeAreaView } from "react-native-safe-area-context";
import EWasteMap from "./components/EWasteMap";
import CustomHeader from "screens/Tracking/components/HeaderComponent";
import Colors from "constants/Colors";

interface EWasteMapScreenProps {
  navigation: any;
}

const EWasteMapScreen = ({ navigation }: EWasteMapScreenProps) => {
  return (
    <SafeAreaView style={{ backgroundColor: Colors.white, flex: 1 }}>
      <CustomHeader
        onBackPress={() => {
          navigation.goBack();
        }}
      />
      <EWasteMap />
    </SafeAreaView>
  );
};

export default EWasteMapScreen;
