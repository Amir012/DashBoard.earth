import Colors from 'constants/Colors';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { ActivityIndicator } from 'react-native-paper';

interface Props {
  color?: string | undefined;
}

const Loader: React.FC<Props> = ({ color }) => (
  <View style={styles.container}>
    <ActivityIndicator size="large" color={color} />
  </View>
);

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: `${Colors.lowContrastGround800}40`,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default Loader;
