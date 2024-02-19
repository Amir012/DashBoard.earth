import React, { useRef } from "react";
import {
  View,
  ScrollView,
  Animated,
  Text,
} from "react-native";
import { LanguageData, LoggedInUserId } from "services/state";
import { useRecoilValue } from "recoil";
import { styles } from "../styles";
import { LanguageTranslation } from "utils/LanguageData";
import PressableComponent from "components/PressableComponent";
import { LinearGradient } from "expo-linear-gradient";
import Colors from "constants/Colors";
import Info from "../../../../assets/svg/Info.svg";
interface Props {
  dateText?:any;
  heading?:any;
  or?:any;
  endText?:any;
  Onpress?:()=>void;
}

const RewardBox: React.FC<Props> = ({  dateText,heading,or,endText,Onpress }) => {
  const language = useRecoilValue(LanguageData);

  return (
    <PressableComponent style={styles.actionView} onPress={Onpress}>
      <Animated.View
        style={[
          styles.animatedView,
          {
            width: "90%",
            height: "100%",
          },
        ]}
      >
        <LinearGradient
          style={styles.gradient}
          locations={[0, 0.8]}
          colors={[Colors.new_gradient, Colors.gradeintColor]}
          start={{ x: 0.1, y: 0.75 }}
          end={{ x: 0.8, y: 0.5 }}
        >
          <View style={{paddingVertical:15,flex:1,paddingHorizontal:28}}>
           <View style={{position:'absolute',right:20,top:"10%"}}>
           <Info fontSize={14} onPress={()=>{Onpress}}/>
           </View>
           <Text style={styles.date}>{dateText}</Text>
           <Text style={styles.heading} numberOfLines={2}>{heading}</Text>
           <Text style={styles.or} numberOfLines={2}>{or}</Text>
           <Text style={styles.endText} numberOfLines={2}>{endText}</Text>
          </View>
        </LinearGradient>
      </Animated.View>
    </PressableComponent>
  );
};
export default RewardBox;
