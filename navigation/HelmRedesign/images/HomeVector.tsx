import * as React from "react";
import Svg, { Path } from "react-native-svg";

export function HomeVector({ focused }: { focused: boolean }) {
  const color = focused ? "#000" : "#999";

  return (
    <Svg width={25} height={24} viewBox="0 0 25 24" fill="none">
      <Path
        d="M21.192 9.923l-7.5-7.5a1.875 1.875 0 00-2.651 0l-7.5 7.5a1.862 1.862 0 00-.55 1.327v9a1.125 1.125 0 001.125 1.125h6a1.125 1.125 0 001.126-1.125v-4.875h2.25v4.875a1.125 1.125 0 001.124 1.125h6a1.125 1.125 0 001.125-1.125v-9a1.862 1.862 0 00-.549-1.327zm-1.7 9.202h-3.75V14.25a1.125 1.125 0 00-1.126-1.125h-4.5a1.125 1.125 0 00-1.125 1.125v4.875h-3.75v-7.72l7.126-7.125 7.124 7.125v7.72z"
        fill={color}
      />
    </Svg>
  );
}
