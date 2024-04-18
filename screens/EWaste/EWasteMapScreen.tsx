import { SafeAreaView } from "react-native-safe-area-context";
import EWasteMap from "./components/EWasteMap";
import CustomHeader from "screens/Tracking/components/HeaderComponent";
import Colors from "constants/Colors";
import { analyticsService } from "services/analytics";
import { useRecoilValue } from "recoil";
import { LoggedInUserId } from "services/state";


interface EWasteMapScreenProps {
  navigation: any;
}

const EWasteMapScreen = ({ navigation }: EWasteMapScreenProps) => {
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  return (
    <SafeAreaView style={{ backgroundColor: Colors.white, flex: 1 }}>
      <CustomHeader
        onBackPress={() => {
          analyticsService.track({
            event: "clicked_x_map_ewaste",
            userId: loggedInUserId,
          });
          navigation.goBack();
        }}
      />
      <EWasteMap />
    </SafeAreaView>
  );
};

export default EWasteMapScreen;
