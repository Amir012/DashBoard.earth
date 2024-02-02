import PressableComponent from "components/PressableComponent";
import React, { useState } from "react";
import { Text, View, Image, TouchableOpacity, Animated } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Colors from "constants/Colors";
import { styles } from "../styles";

interface Props {
  onPressAction?: () => void;
  isActive?: boolean;
  titleText?: string;
  descriptionText?: string;
}

const TrackingAction: React.FC<Props> = ({
  onPressAction,
  titleText,
  descriptionText,
}) => {
  const [actionHeight] = useState(new Animated.Value(158));
  const [actionWidth] = useState(new Animated.Value(158));

  return (
    <PressableComponent
      style={styles.actionView}
      onPress={onPressAction}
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
        style={styles.IconPress}
        onPress={onPressAction}
      >
        <View style={styles.IconView}>
          <Image
            style={styles.addIcon}
            source={require("../../../../assets/images/PlusCircle.png")}
          />
          <Text style={styles.graident_text} numberOfLines={2}>{titleText}</Text>
          <Text style={styles.graident_text_2} numberOfLines={1}>{descriptionText}</Text>
        </View>
      </TouchableOpacity>
    </PressableComponent>
  );
};

export default TrackingAction;
