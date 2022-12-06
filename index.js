import { registerRootComponent } from 'expo';
import {Text} from  "react-native";
import { TextInput } from 'react-native-paper';

import App from './App';

TextInput.defaultProps = TextInput.defaultProps || {};TextInput.defaultProps.allowFontScaling = false;Text.defaultProps = Text.defaultProps || {};Text.defaultProps.allowFontScaling = false;

// registerRootComponent calls AppRegistry.registerComponent('main', () => App);
// It also ensures that whether you load the app in Expo Go or in a native build,
// the environment is set up appropriately
registerRootComponent(App);
