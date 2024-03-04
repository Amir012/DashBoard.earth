import { View, Image } from "react-native"
import CustomHeader from "../../Tracking/components/HeaderComponent";

const OhmOnboarding1 = ({onBackPress, onNextPress}) => {
    return <View style={{flex: 1}}>
         <CustomHeader
        onBackPress={onBackPress}
      />
      <View>
        <Image source={require("../../../assets/images/Ohm1.png")} />
      </View>
    </View>;
}

export default OhmOnboarding1;