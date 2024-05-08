import { View } from "react-native";

interface Props {
    numItems: number;
    selectedItem: number;
}

const ProgressDotSlider = ({ numItems, selectedItem }: Props) => {
    return (
        <View style={{ flexDirection: "row", paddingBottom: 20 }}>
            {Array.from({ length: numItems }, (_, i) => (
                <View key={i} style={{ paddingRight: i > 0 ? 6 : 0 }}>
                    <View
                        style={{
                            backgroundColor: "#70BB67",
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