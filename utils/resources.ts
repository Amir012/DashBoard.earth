import * as Font from 'expo-font';
import { Ionicons } from '@expo/vector-icons';

const fonts = {
  ...Ionicons.font,
  'gilroy-bold': require('../assets/fonts/Gilroy-Bold.otf'),
  'gilroy-light': require('../assets/fonts/Gilroy-Light.otf'),
  'gilroy-semibold': require('../assets/fonts/Gilroy-Semibold.ttf'),
  'gilroy-medium': require('../assets/fonts/Gilroy-Medium.ttf'),
  'gilroy-extrabold': require('../assets/fonts/Gilroy-Extrabold.ttf'),
  'Gilroy-Heavy': require('../assets/fonts/Gilroy-Heavy.ttf'),
  'karla-bold': require('../assets/fonts/Karla-Bold.ttf'),
  'karla-regular': require('../assets/fonts/Karla-Regular.ttf'),
  'Lato-Medium': require('../assets/fonts/Lato-Medium.ttf'),
  'DelaGothicOne-Regular': require('../assets/fonts/DelaGothicOne-Regular.ttf'),
};

export const useFonts = () => {
  const [loaded] = Font.useFonts(fonts);

  return loaded;
}

export const loadFonts = async () => {
  await Font.loadAsync(fonts);
};