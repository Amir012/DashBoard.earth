import React, { useState } from "react";
import { Text } from "react-native";
import Button from "components/Button";
import Screen from "components/Screen";
import Colors from "constants/Colors";
import NetInfo from "@react-native-community/netinfo";
import { reloadAsync } from "expo-updates";
import LoadingButton from "components/LoadinButton";
import { styles } from "./styles";

interface Props {
  navigation: any;
}


const NetworkErrorScreen: React.FC<Props> = ({ navigation }) => {
  const [loading, setLoading] = useState(false);
  NetInfo.addEventListener((state) => {
    if (state.isConnected) {
      reloadContanier();
    }
  });

  const HandlePress = () => {
    setLoading(true);
    NetInfo.fetch().then((state) => {
      console.log(state);
      if (state.isConnected) {
        reloadContanier();
        setLoading(false);
      } else {
        setLoading(false);
      }
    });
  };

  const reloadContanier = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: "AppAutoUpdateScreen" }],
    });
  }
  return (
    <Screen
      style={{
        flex: 1,
        backgroundColor: Colors.waterGreen,
        justifyContent: "center",
      }}
    >
      <Text style={styles.title}>
       No Internet
      </Text>
      {loading ? (
        <LoadingButton containerStyle={styles.btn} />
      ) : (
        <Button
          style={styles.btn}
          onPress={HandlePress}
          label="TRY AGAIN"
        />
      )}
    </Screen>
  );
};
export default NetworkErrorScreen;
