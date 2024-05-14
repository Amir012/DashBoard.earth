import * as React from "react";
import Svg, { G, Path, Defs, ClipPath } from "react-native-svg";

export function GreenCircle() {
  return (
    <Svg width={17} height={17} viewBox="0 0 17 17" fill="none">
      <G
        clipPath="url(#clip0_1119_3543)"
        fillRule="evenodd"
        clipRule="evenodd"
        fill="#F2F1EF"
      >
        <Path d="M11.12 2.649a5.966 5.966 0 103.538 5.453v-.61a.663.663 0 011.326 0v.61a7.294 7.294 0 01-13.41 3.966 7.292 7.292 0 019.085-10.63.663.663 0 11-.54 1.211z" />
        <Path d="M15.79 2.33a.663.663 0 010 .938L9.16 9.904a.663.663 0 01-.937 0l-1.99-1.989a.663.663 0 11.938-.937l1.52 1.52 6.16-6.167a.663.663 0 01.938 0z" />
      </G>
      <Defs>
        <ClipPath id="clip0_1119_3543">
          <Path
            fill="#fff"
            transform="translate(.736 .147)"
            d="M0 0H15.9103V15.9103H0z"
          />
        </ClipPath>
      </Defs>
    </Svg>
  );
}
