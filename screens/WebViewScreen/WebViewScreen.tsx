import { RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import Screen from '../../components/Screen';
import { RootStackParamList } from '../../navigation/types';
import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import WebView from 'react-native-webview';

interface Props {
  navigation: StackNavigationProp<RootStackParamList, 'WebView'>;
  route: RouteProp<RootStackParamList, 'WebView'>;
}

const WebViewScreen: React.FC<Props> = ({ route }) => {
  return (
    <Screen>
      <SafeAreaView style={styles.container}>
        <WebView source={route?.params} />
      </SafeAreaView>
    </Screen>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default WebViewScreen;
