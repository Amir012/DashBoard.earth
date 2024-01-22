import PressableComponent from "components/PressableComponent";
import React, { useState } from "react";
import { Text, View, Image, TouchableOpacity, Animated } from "react-native";
import { useRecoilValue } from "recoil";
import { LanguageData } from "services/state";
import { LinearGradient } from "expo-linear-gradient";
import Colors from "constants/Colors";
import { styles } from "../styles";
import { useUserSettings } from "context/UserProvider";

interface Props {
  onPressAction?: () => void;
  isActive?: boolean;
  heading?:any;
  desc?:any;
}

const CompostAction: React.FC<Props> = ({ onPressAction, isActive,heading,desc }) => {
  const language = useRecoilValue(LanguageData);
  const { setCompostTooltipPosition, setCompostTooltipOffset } = useUserSettings();
  const [actionHeight] = useState(new Animated.Value(158));
  const [actionWidth] = useState(new Animated.Value(158));
  const [active, setActive] = useState(false);

  return (
    <PressableComponent
      disabled={active}
      style={styles.actionView}
      onPress={() => {
        setActive(true);
        onPressAction?.();
      }}
      onLayout={(event) => {
        if (isActive) {
          setCompostTooltipOffset(event.nativeEvent.layout.y)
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
        disabled={active}
        style={styles.IconPress}
        onPress={() => {
          setActive(true);
          onPressAction?.();
        }}
      >
        <View style={styles.IconView}>
          <Image
            style={styles.addIcon}
            source={require("../../../../assets/images/PlusCircle.png")}
          />
          <Text style={styles.graident_text}>
            {heading}
          </Text>
          <Text style={styles.graident_text_2}>
            {desc}
          </Text>
        </View>
      </TouchableOpacity>
    </PressableComponent>
  );
};

export default CompostAction;
