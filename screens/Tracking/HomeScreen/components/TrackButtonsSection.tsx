import { View, Text, StyleSheet } from "react-native";

interface TrackButtonsSectionProps {
    titleText: string;
    children: React.ReactNode;
}

export const SectionSeparator = () => {
    return (
        <View style={styles.separator} />
    );
}

const TrackButtonsSection = ({ titleText, children }: TrackButtonsSectionProps) => {
  return (
    <View style={styles.section}>
      <View>
        <Text
          style={styles.sectionTitle}
        >
          {titleText}
        </Text>
      </View>
      <View>{children}</View>
    </View>
  );
};

export default TrackButtonsSection;

const styles = StyleSheet.create({
  sectionTitle: {
    color: "#253837",
    fontFamily: "gilroy-semibold",
    fontSize: 16,
    fontWeight: "600",
    lineHeight: 20,
    paddingHorizontal:15,
    paddingBottom: 7,
  },
  section: {
    width: '100%',
  },
  separator: {
    height: 10,
  },
})