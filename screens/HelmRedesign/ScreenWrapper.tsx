import { StyleProp, View, ViewStyle, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export function ScreenWrapper({
  children,
  backgroundColor = "transparent",
  noPadding = false,
  paddingHorizontal = 20,
  style,
}: {
  children: React.ReactNode;
  backgroundColor?: string;
  style?: StyleProp<ViewStyle>;
  noPadding?: boolean;
  paddingHorizontal?: number;
}) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        {
          flex: 1,
          alignItems: "center",
          paddingTop: insets.top,
          paddingBottom: insets.bottom,
          paddingHorizontal,
          backgroundColor,
        },
        noPadding && styles.noPadding,
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  noPadding: {
    paddingTop: 0,
    paddingBottom: 0,
    paddingLeft: 0,
    paddingRight: 0,
  },
});
