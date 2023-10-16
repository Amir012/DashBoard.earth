import PressableComponent from "components/PressableComponent";
import React, { useState } from "react";
import {
  Text,
  View,
  Image,
  TouchableOpacity,
  Animated,
} from "react-native";
import { useRecoilValue } from "recoil";
import { LanguageData } from "services/state";
import { LanguageTranslation } from "utils/LanguageData";
import { LinearGradient } from "expo-linear-gradient";
import CompostMemberAvatars, { Member } from "components/CompostMemberAvatars";
import Typography from "constants/Typography";
import Colors from "constants/Colors";
import { styles } from "../styles";
import Tooltip from "react-native-walkthrough-tooltip";

interface Props {
  onPressAction: () => void;
  members: Member[];
  totalMembers: number;
  showTooltip: boolean;
  onCloseTooltip: () => void;
}

const CompostAction: React.FC<Props> = ({
  onPressAction,
  members,
  totalMembers,
  showTooltip,
  onCloseTooltip,
}) => {
  const language = useRecoilValue(LanguageData);
  const [actionHeight] = useState(new Animated.Value(233));
  const [actionWidth] = useState(new Animated.Value(233));

  return (
    <>
      <Text style={styles.featured}>
        {LanguageTranslation("HOME_HEADER", language) || "Action for you in"}
      </Text>
      <Tooltip
        isVisible={showTooltip}
        useInteractionManager={true}
        arrowSize={{ width: 60, height: 29 }}
        displayInsets={{ top: 0, bottom: 0, left: 50, right: 50 }}
        contentStyle={styles.compostActionToolTipContent}
        content={
          <View
            style={styles.compostActionToolTip}
          >
            <View>
              <Text
                style={styles.compostActionToolTipHeader}
              >
                {LanguageTranslation("MVP_TOOLTIP_1_HEADER", language)}
              </Text>
            </View>
            <View style={styles.compostActionToolTipBody}>
              <Text style={styles.compostActionToolTipBodyText}>
                {LanguageTranslation("MVP_TOOLTIP_1_BODY", language)}
              </Text>
            </View>
            <View style={styles.compostActionToolTipAction}>
              <TouchableOpacity
                style={styles.compostActionToolTipButton}
                onPress={onCloseTooltip}
              >
                <Text
                  style={styles.compostActionToolTipButtonText}
                >
                  {LanguageTranslation("MVP_TOOLTIP_1_CTA", language)}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        }
        placement="bottom"
        onClose={onCloseTooltip}
      >
        <PressableComponent style={styles.actionView} onPress={onPressAction}>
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
          <TouchableOpacity style={styles.IconPress} onPress={onPressAction}>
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
      </Tooltip>

      <View style={styles.weeklyLoggedText}>
        <View style={styles.weeklyLoggedText}>
          <CompostMemberAvatars
            members={members}
            totalMembers={totalMembers}
            imageSize={24}
            imageRadius={30}
            descriptionStyle={[
              Typography.Beta_terms_condidtion,
              {
                color: Colors.primaryGround900,
                opacity: 0.6,
              }
            ]}
          />
          <Text style={styles.component_text}>
            {LanguageTranslation("HOME_SOCIAL_COUNTER", language)}
          </Text>
        </View>
      </View>
    </>
  );
};

export default CompostAction;
