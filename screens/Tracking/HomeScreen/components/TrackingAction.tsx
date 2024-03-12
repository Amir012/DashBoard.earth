import PressableComponent from "components/PressableComponent";
import React, { useState } from "react";
import { Text, View, Image, TouchableOpacity, Animated } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Colors from "constants/Colors";
import { styles } from "../styles";
import { ActivityIndicator } from "react-native-paper";

interface Props {
  onPressAction?: () => void;
  isActive?: boolean;
  titleText?: string;
  descriptionText?: string;
  CompostLoading?: boolean;
  isInsideTooltip?: boolean;
}

const TrackingAction: React.FC<Props> = ({
  onPressAction,
  titleText,
  descriptionText,
  CompostLoading,
  isInsideTooltip,
}) => {
  const [actionHeight] = useState(new Animated.Value(63));

  return (
    <PressableComponent
      style={isInsideTooltip?styles.actionViewTooltip:styles.actionView}
      onPress={onPressAction}
      disabled={CompostLoading}
    >
      <Animated.View
        style={[
          styles.animatedView,
          {
            width: "100%",
            height: isInsideTooltip?69:actionHeight,
          },
        ]}
      >
        <LinearGradient
          style={styles.gradient}
          locations={[0, 0.7]}
          colors={[Colors.login_gradient, Colors.gradeintColor]}
          start={{ x: 0, y: 1 }}
          end={{ x: 1.3, y: 0.1 }}
        ></LinearGradient>
      </Animated.View>
      <TouchableOpacity
        style={styles.IconPress}
        onPress={onPressAction}
        disabled={CompostLoading}
      >
        {CompostLoading ? (
          <View style={styles.IconView}>
            <ActivityIndicator
              color={Colors.primaryGround900}
              size="small"
              style={{ flex: 1 }}
            />
          </View>
        ) : (
          <View style={styles.IconView}>
            <View style={{flexDirection:'column'}}>
            <Text style={styles.graident_text} numberOfLines={2}>
              {titleText}
            </Text>
            <Text style={styles.graident_text_2} numberOfLines={1}>
              {descriptionText}
            </Text>
            </View>
            <Image
              style={styles.addIcon}
              source={require("../../../../assets/images/ArrowCircleRight.png")}
            />
          </View>
        )}
      </TouchableOpacity>
    </PressableComponent>
  );
};

export default TrackingAction;
