import React, { useEffect } from "react";
import { ScrollView, View } from "react-native";
import * as Updates from "expo-updates";
import Header from "components/Header";
import TitleText from "components/TitleText";
import { styles } from "./styles";
import Colors from "constants/Colors";
import { reloadAsync, fetchUpdateAsync } from "expo-updates";
import Button from "components/Button";
interface Props {
  route: any;
  navigation: any;
}

const AppAutoUpdateScreen: React.FC<Props> = () => {
  useEffect(() => {
    Updates();
  });
  const [loading, setLoading] = React.useState(false);
  const Updates = async () => {
    try {
      const { isNew } = await fetchUpdateAsync();
      if (isNew) {
        await reloadAsync();
      } else {
        await reloadAsync();
      }
    } catch (e) {
      await reloadAsync();
    }
  };

  const onPress = async () => {
    setLoading(true);
    await reloadAsync();
    setLoading(false);
  };

  return (
    <View style={styles.updateContainer}>
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          backgroundColor: Colors.warmNeutralGround,
        }}
        bounces={false}
      >
        <Header
          title="DASHBOARD.EARTH"
          containerStyle={styles.updateHeader}
          titleStyle={styles.updateHeaderTitle}
        />
        <View style={{ marginTop: 71 }}>
          <TitleText style={styles.updateOnboardingText}>
            Please wait...{"\n"}The app is about to {"\n"} update to the latest{" "}
            {"\n"}Version.Please reload your app.
          </TitleText>
        </View>

        <Button
          disabled={loading}
          label={loading ? "loading.." : "Reload"}
          style={styles.reloadButton}
          onPress={onPress}
        />
      </ScrollView>
    </View>
  );
};

export default AppAutoUpdateScreen;
