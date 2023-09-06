import React from 'react';
import { StyleSheet, TouchableOpacityProps, View } from 'react-native';
import Colors from 'constants/Colors';
import { ActivityIndicator } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';

interface Props extends TouchableOpacityProps {
  containerStyle: any;
  indicatorColor: any;
}

const CustomeLoadingButton: React.FC<Props> = ({ containerStyle, indicatorColor }) => (
    <LinearGradient
    style={styles.gradient}
    locations={[0, 0.7, 1]}
    colors={[Colors.login_gradient, Colors.login_gradient_2]}
    start={{ x: 0, y: 1 }}
    end={{ x: 1, y: 0.5 }}
  >
    <View
      style={[
        styles.container,
        containerStyle,
      ]}
    >
      <ActivityIndicator
      size="small"
      color={indicatorColor}
      style={{ alignSelf: 'center' }}
    />
    </View>
  </LinearGradient>
);

const styles = StyleSheet.create({
  gradient: {
    width: "88%",
    height: 45,
    alignSelf: "center",
    alignItems: "center",
    borderRadius: 50,
    marginTop: 10,
    paddingTop: "0.1%",
  },
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.touchResponsiveItems,
    height: 45,
    paddingHorizontal: 15,
  },
  ImageStyle: {
    height: 40,
    width: 40,
    borderRadius: 50,
  },
  primary: {
    borderRadius: 44,
  },
  secondary: {
    borderRadius: 44,
    backgroundColor: Colors.progressBar,
    shadowColor: Colors.secondary,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.7,
    shadowRadius: 2,
    elevation: 2,
  },
  inactive: {
    borderRadius: 44,
    backgroundColor: Colors.progressBar,
  },
  side: {
    borderTopLeftRadius: 44,
    borderBottomLeftRadius: 44,
  },
  label: {
    color: Colors.secondary,
    fontSize: 15,
    flex: 1,
  },
  disabled: {
    backgroundColor: Colors.disableButton,
    opacity: 0.5,
  },
});


export default CustomeLoadingButton;
