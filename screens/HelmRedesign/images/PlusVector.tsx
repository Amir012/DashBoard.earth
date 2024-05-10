import * as React from "react";

import { ColorValue, View } from "react-native";
import Svg, { Rect, Path } from "react-native-svg";

export function PlusVector({
  color = "#1A3E14",
  size = "medium",
}: {
  size?: "medium" | "small";
  color?: ColorValue;
}) {
  const width = size === "medium" ? 48 : 24;
  const height = size === "medium" ? 48 : 24;

  return (
    <View style={{ height, width }}>
      <Svg height="100%" width="100%" viewBox="0 0 48 48" fill="none">
        <Rect height="100%" width="100%" rx={24} fill={color} />
        <Path
          d="M23.327 16.285l.177.177-.177-.177a1.188 1.188 0 00-.348.84v5.688h-5.687c-.315 0-.617.125-.84.347l.177.177-.177-.177a1.188 1.188 0 00.84 2.027h5.687v5.688a1.188 1.188 0 002.375 0v-5.688h5.688a1.187 1.187 0 100-2.375h-5.688v-5.687a1.188 1.188 0 00-2.027-.84z"
          fill="#fff"
          stroke="#fff"
          strokeWidth={0.5}
        />
      </Svg>
    </View>
  );
}
