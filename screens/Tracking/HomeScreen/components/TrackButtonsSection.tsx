import Typography from "constants/Typography";
import { View, Text, StyleSheet } from "react-native";
import Colors from "constants/Colors";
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
    color: Colors.primaryGround900,
    ...Typography.giloryBold_18_23,
    paddingHorizontal:15,
    paddingBottom: 12,
  },
  section: {
    width: '100%',
  },
  separator: {
    height: 10,
  },
})