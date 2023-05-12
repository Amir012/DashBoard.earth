import React from "react";
import { View, Text, SafeAreaView, ScrollView } from "react-native";
import { default as ProgressImage } from "react-native-image-progress";
import { styles } from "../styles";
import Button from "components/Button";
import { ActivityIndicator } from "react-native-paper";
import Colors from "constants/Colors";

interface Props {
  route: any;
  navigation: any;
}

const YardCongratsScreen: React.FC<Props> = ({ route, navigation }) => {
  const { stepData } = route.params;
  return (
    <SafeAreaView style={styles.congratsMain}>
      <ScrollView style={styles.congratsScroll}>
        <View style={{ marginTop: 32 }} />
        <Text style={styles.congratsTitle}>
          {stepData?.localeStrings?.richDescription}
        </Text>
        {stepData?.image?.url && (
          <View style={{ marginHorizontal: 26, marginTop: 38 }}>
            <ProgressImage
              renderIndicator={() => (
                <ActivityIndicator color={Colors.boldGreenGround} />
              )}
              style={styles.congratsImg}
              source={{ uri: stepData?.image?.url }}
            />
          </View>
        )}
        <Text style={styles.congratsDes}>
          {stepData?.localeStrings?.richCompletionConfirmation}
        </Text>
      </ScrollView>
      <Button
        style={styles.congratsButton}
        type={"primary"}
        label={stepData?.localeStrings?.completedButtonText || "Got It"}
        onPress={() => navigation.pop()}
      />
    </SafeAreaView>
  );
};
export default YardCongratsScreen;
