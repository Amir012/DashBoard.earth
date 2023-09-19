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
    <View style={styles.morePathMain}>
      <View style={{ marginTop: "8%" }}>
        <ScrollView
          style={{
            paddingTop: "8%",
          }}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.HomeContainer}>
            <Text style={styles.featured} numberOfLines={1}>
             
                { LanguageTranslation("HOME_ACTIONS_FOR_YOU", language) ||
                  "Action for you in"}
            </Text>
          </View>
          <Text style={styles.Impact} numberOfLines={1}>
            {LanguageTranslation("HOME_IMPACT", language)}
          </Text>
        </ScrollView>
      </View>
    </View>
  );
};
export default Reward;
