import * as React from "react";
import Svg, { Path } from "react-native-svg";

export function ProfileVector({ focused }: { focused: boolean }) {
  const color = focused ? "#000" : "#999";

  return (
    <Svg width={25} height={24} viewBox="0 0 25 24" fill="none">
      <Path
        d="M12.967 1.875A10.125 10.125 0 1023.092 12 10.136 10.136 0 0012.967 1.875zm-4.54 16.553a5.625 5.625 0 019.08 0 7.849 7.849 0 01-9.08 0zm1.915-7.178a2.625 2.625 0 115.25 0 2.625 2.625 0 01-5.25 0zm8.812 5.62a7.825 7.825 0 00-2.719-2.196 4.875 4.875 0 10-6.937 0 7.825 7.825 0 00-2.719 2.195 7.875 7.875 0 1112.366 0h.01z"
        fill={color}
      />
    </Svg>
  );
}
