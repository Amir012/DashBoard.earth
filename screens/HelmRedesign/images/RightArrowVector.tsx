import * as React from "react";

import Svg, { Path } from "react-native-svg";

export function RightArrowVector({ color }: { color?: string }) {
  return (
    <Svg width={22} height={23} viewBox="0 0 22 23" fill="none">
      <Path
        d="M15.854 12.23L8.98 19.105a1.033 1.033 0 01-1.46-1.461l6.145-6.144L7.52 5.355a1.033 1.033 0 011.461-1.461l6.875 6.875a1.03 1.03 0 01-.002 1.46z"
        fill={color ?? "#000"}
      />
    </Svg>
  );
}
