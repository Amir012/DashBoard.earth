import { View, Text, StyleSheet } from "react-native";

import { TrackActionItem } from "./TrackActionItem";
import { TrackSectionItem } from "./types";

export function TrackActionSection({
  sectionTitle,
  items = [],
}: {
  sectionTitle: string;
  items: TrackSectionItem[];
}) {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>{sectionTitle}</Text>
      {items.map((item, index) => (
        <TrackActionItem
          key={index}
          title={item.title}
          tickets={item.rewardAmount}
          loading={false}
          onPress={() => {}}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 30,
  },
  header: {
    fontFamily: "gilroy-heavy",
    fontSize: 18,
    fontWeight: "900",
    marginBottom: 20,
  },
});
