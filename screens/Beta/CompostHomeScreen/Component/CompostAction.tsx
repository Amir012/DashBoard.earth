import PressableComponent from "components/PressableComponent";
import React, { useState } from "react";
import { Text, View, Image, TouchableOpacity, Animated } from "react-native";
import { useRecoilValue } from "recoil";
import { LanguageData } from "services/state";
import { LanguageTranslation } from "utils/LanguageData";
import { LinearGradient } from "expo-linear-gradient";
import CompostMemberAvatars, { Member } from "components/CompostMemberAvatars";
import Typography from "constants/Typography";
import Colors from "constants/Colors";
import { styles } from "../styles";
import Tooltip from "react-native-walkthrough-tooltip";
import { useUserSettings } from "context/UserSettingsProvider";

interface Props {
  onPressAction?: () => void;
  isActive?: boolean;
}

const CompostAction: React.FC<Props> = ({ onPressAction, isActive }) => {
  const language = useRecoilValue(LanguageData);
  const { setCompostTooltipPosition } = useUserSettings();
  const [actionHeight] = useState(new Animated.Value(233));
  const [actionWidth] = useState(new Animated.Value(233));

  return (
    <PressableComponent
      disabled={!isActive}
      style={styles.actionView}
      onPress={onPressAction}
      onLayout={(event) => {
        if (isActive) {
          event.target.measure((x, y, width, height, pageX, pageY) => {
            setCompostTooltipPosition(pageY);
          });
        }
      }}
    >
      <Animated.View
        style={[
          styles.animatedView,
          {
            width: actionWidth,
            height: actionHeight,
          },
        ]}
      >
        <LinearGradient
          style={styles.gradient}
          locations={[0, 0.7]}
          colors={[Colors.login_gradient, Colors.gradeintColor]}
          start={{ x: 0.5, y: 0.9 }}
          end={{ x: 0.5, y: 0.1 }}
        ></LinearGradient>
      </Animated.View>
      <TouchableOpacity
        disabled={isActive}
        style={styles.IconPress}
        onPress={onPressAction}
      >
        <View style={styles.IconView}>
          <Image
            style={styles.addIcon}
            source={require("../../../../assets/images/PlusCircle.png")}
          />
          <Text style={styles.graident_text}>
            {LanguageTranslation("HOME_BUTTON", language)}
          </Text>
        </View>
      </TouchableOpacity>
    </PressableComponent>
  );
};

export default CompostAction;
