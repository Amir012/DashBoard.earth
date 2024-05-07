import React from "react";
import ContentLoader, { Rect } from "react-content-loader/native";
import { View } from "react-native";

interface Props {
  props?: any;
  height?: any;
  width?: any;
}

const ShadowLoader: React.FC<Props> = ({ props, height, width }) => (
  <View>
    <ContentLoader
      speed={2}
      width={width ? width : 280}
      height={height ? height : 260}
      backgroundColor="#D9D9D9"
      foregroundColor="#FFFDF5"
      {...props}
    >
      <Rect x="0" y="0" rx="17" ry="15" width="100%" height="100%" />
    </ContentLoader>
  </View>
);

export default ShadowLoader;
