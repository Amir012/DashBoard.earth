import { View, Image, Text } from "react-native"
import CustomHeader from "../../Tracking/components/HeaderComponent"
import PrimaryButton from "components/PrimaryButton";

const OhmOnboarding1 = ({ imageSource, onBackPress, titleText, bodyText, continueText, onNextPress}) => {
    return <View style={{flex: 1}}>
         <CustomHeader
        onBackPress={onBackPress}
      />
      <View>
        <Image source={imageSource} />
      </View>
      <View>
        <Text style={{
            color: '#253837',
            fontSize: 15,
            fontFamily: 'gilroy-medium',
            fontWeight: '500',
            lineHeight: 22,
        }}>
            {titleText}
        </Text>
        <Text style={{
            color: '#253837',
            fontFamily: 'gilroy-semibold',
            fontSize: 24,
            lineHeight: 28,
            fontWeight: '600',
        }}>{bodyText}</Text>
      </View>
      <PrimaryButton titleText={continueText} onPress={onNextPress} />
    </View>;
}

export default OhmOnboarding1;