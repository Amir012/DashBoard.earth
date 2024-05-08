import { View, StyleSheet } from "react-native";
import Colors from "../../../../constants/Colors";

interface Props {
    numItems: number;
    selectedItem: number;
}

const ProgressDotSlider = ({ numItems, selectedItem }: Props) => {
    return (
        <View style={styles.container}>
            {Array.from({ length: numItems }, (_, i) => (
                <View key={i} style={styles.item}>
                    <View
                        style={{
                            backgroundColor: Colors.impactGreen,
                            width: i === selectedItem? 24 : 6,
                            height: 6,
                            borderRadius: 54,
                        }}
                    />
               </View>
            ))}
        </View>
    );
}

export default ProgressDotSlider;

const styles = StyleSheet.create({
  item: {
    paddingRight: 6,
  },
  container: {
    flexDirection: "row",
    paddingBottom: 20,
  },
})