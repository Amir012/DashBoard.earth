import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  BackHandler,
  Platform,
  Linking,
  ScrollView,
  Alert,
} from "react-native";
import { styles } from "./styles";
import { useRecoilValue } from "recoil";
import { LanguageTranslation } from "utils/LanguageData";
import { LanguageData } from "services/state";
interface Props {
  navigation: any;
  route: any;
}
const Reward: React.FC<Props> = ({ navigation, route }) => {
  const language = useRecoilValue(LanguageData);


  return (
    <View style={styles.main_container_fork3}>
    <ScrollView
      style={styles.mainScrollView}
      showsVerticalScrollIndicator={false}
    >
    </ScrollView>
  </View>
  );
};
export default Reward;
