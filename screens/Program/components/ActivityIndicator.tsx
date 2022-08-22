import React from 'react';
import { ActivityIndicator } from 'react-native-paper';

interface Props {
  style?: any;
  color?: any;
}

const CustomActivityIndicator: React.FC<Props> = ({ style, color }) => {
  return <ActivityIndicator style={style} color={color} size="small" />;
};
export default CustomActivityIndicator;
