import { View, Text, StyleSheet } from "react-native";

interface Props {
    text: string;
    icon: React.ReactNode;
}

const StarBadge = ({ text, icon }: Props) => {
  return (
    <View
      style={styles.container}
    >
      <View style={styles.item}>
        <Text
          style={styles.text}
        >
          {text}
        </Text>
      </View>
      {icon}
    </View>
  );
};

export default StarBadge;

const styles = StyleSheet.create({
  text: {
    fontFamily: "gilroy-extrabold",
    fontSize: 20,
    fontWeight: "900",
    lineHeight: 20,
  },
  item: {
    paddingTop: 2,
    paddingRight: 6,
  },
  container: {
    paddingHorizontal: 15,
    paddingVertical: 6,
    backgroundColor: "#FFF",
    borderRadius: 90,
    flexDirection: "row",
  },
})