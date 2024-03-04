import PressableComponent from "components/PressableComponent";
import React, { useState } from "react";
import { Text, View, Image, TouchableOpacity, Animated, Platform } from "react-native";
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
  isInsideTooltip = false,
}) => {
  const [actionHeight] = useState(new Animated.Value(158));
  const [actionWidth] = useState(new Animated.Value(158));

  return (
    <PressableComponent
      style={styles.actionView}
      onPress={onPressAction}
      disabled={CompostLoading}
    >
      <Animated.View
        style={[
          styles.animatedView,
          {
            width: actionWidth,
            height: actionHeight,
          },
          !isInsideTooltip && {
            elevation: 60,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 5 },
            shadowOpacity: Platform.OS === "ios" ? 0.22 : 0.1,
            shadowRadius: Platform.OS === "ios" ? 4 : 1,
          }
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
            <Image
              style={styles.addIcon}
              source={require("../../../../assets/images/PlusCircle.png")}
            />
            <Text style={styles.graident_text} numberOfLines={2}>
              {titleText}
            </Text>
            <Text style={styles.graident_text_2} numberOfLines={1}>
              {descriptionText}
            </Text>
          </View>
        )}
      </TouchableOpacity>
    </PressableComponent>
  );
};

export default TrackingAction;
