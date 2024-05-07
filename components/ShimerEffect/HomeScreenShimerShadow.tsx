import React, { useEffect, useState } from "react";
import {
  View,
  Dimensions,
  ScrollView,
} from "react-native";
import { styles } from "../../screens/HomeScreen/styles";
import ShadowLoader from "../ShadowLoading";
interface Props {
  navigation: any;
  route: any;
}
const HomeScreenShimer: React.FC<Props> = ({ navigation }) => {
  const [screenWidth, setScreenWidth] = useState(
    Dimensions.get("window").width
  );

  useEffect(() => {
    const updateDimensions = () => {
      setScreenWidth(Dimensions.get("window").width);
    };

    Dimensions.addEventListener("change", updateDimensions);

    return () => {
      Dimensions.removeEventListener("change", updateDimensions);
    };
  }, []);

    return (
        <View style={styles.morePathMain}>
        <View style={{ marginTop: "8%" }}>
          <ScrollView
            style={{
              paddingTop: "8%",
            }}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.HomeContainer}>
            <ShadowLoader height={20} width={screenWidth -60} />
            
                <View style={{marginTop:10}}>
                  <ShadowLoader height={15} width={screenWidth - 100}/>
                </View>
            </View>
            <View style={styles.ActionShadowBoxLoading}>
            <ShadowLoader height={260} width={260} />
            <View style={{ paddingHorizontal: 15 }}>
              <ShadowLoader height={260} width={260} />
            </View>
          </View>
              <View style={{ paddingHorizontal: 20 }}>
                <ShadowLoader height={350} width={screenWidth - 40} />
              </View>
          </ScrollView>
        </View>
      </View>
    );
  
};
export default HomeScreenShimer;