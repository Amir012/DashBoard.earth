import React from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import Colors from 'constants/Colors';

const Loader: React.FC = () => (
  <View style={styles.container}>
    <ActivityIndicator size="large" animating color={Colors.touchResponsiveItems} />
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default Loader;
