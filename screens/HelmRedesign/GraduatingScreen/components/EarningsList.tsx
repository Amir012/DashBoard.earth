import { ScrollView, StyleSheet, View } from "react-native";

import Colors from "constants/Colors";
import { EarningsItem } from "./EarningsItem";
import { EarningsItemType } from "./types";

export function EarningsList({ earnings }: { earnings: EarningsItemType[] }) {
  return (
    <ScrollView>
      <View style={styles.container}>
        {earnings.map(({ stars, name, timesDone }, index) => (
          <EarningsItem
            key={index}
            stars={stars}
            name={name}
            timesDone={timesDone}
          />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    borderTopWidth: 1,
    borderColor: Colors.box_color,
    marginTop: 12,
    paddingTop: 12,
    marginBottom: 12,
  },
});
