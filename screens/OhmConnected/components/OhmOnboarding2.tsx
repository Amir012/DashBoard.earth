import { View, Image } from "react-native";
import CustomHeader from "../../Tracking/components/HeaderComponent";

const OhmOnboarding2 = ({ onBackPress }) => {
  return (
    <View style={{ flex: 1 }}>
      <CustomHeader onBackPress={onBackPress} />
      <View>
        <Image source={require("../../../assets/images/Ohm2.png")} />
      </View>
    </View>
  );
};

export default OhmOnboarding2;