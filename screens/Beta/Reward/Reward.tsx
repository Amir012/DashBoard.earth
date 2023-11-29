import React, { useEffect, useRef } from "react";
import { View, Text, TouchableOpacity, ScrollView, Image, Dimensions, TextInput, Keyboard, BackHandler } from "react-native";
import { LanguageData, LoggedInUserId, setDefaultTabKey } from "services/state";
import { useRecoilValue, useSetRecoilState } from "recoil";
import { styles } from "./styles";
import { LanguageTranslation } from "utils/LanguageData";
import Checkbox from "../../../assets/svg/Checkbox.svg";
import { openUrlWithBrowser } from "utils/url";
import { prizeURI } from "services/links";
import { analyticsService } from "services/analytics";
import InviteUsers from "../../../components/InviteUsers";
import MarkDown from "components/MarkDown";
import { useFocusEffect, useScrollToTop } from "@react-navigation/native";

interface Props {
  navigation: any;
  route: any;
}

const RewardItem = ({
  icon,
  text,
}: {
  icon: React.ReactNode;
  text: string;
}) => {
  return (
    <View style={styles.rowDescription}>
      <View style={styles.iconDescription}>{icon}</View>
      <View style={styles.description}>
        <Text numberOfLines={2} style={styles.textDescription}>
          {text}
        </Text>
      </View>
    </View>
  );
};

const Reward: React.FC<Props> = ({ navigation, route }) => {
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const scrollRef = useRef<ScrollView>(null);
  const textInput = useRef<TextInput>(null);
  const getDefaultTab = useRecoilValue(setDefaultTabKey);
  const setDefaultTab = useSetRecoilState(setDefaultTabKey);
  useEffect(() => {
    if (getDefaultTab) {
      setDefaultTab(false);
      scrollRef.current?.scrollTo({
        x: 0,
        animated: true,
      });
    }
  }, [getDefaultTab]);
  useFocusEffect(
    React.useCallback(() => {
      scrollRef.current?.scrollTo({
        y: 0,
        animated: true,
      });
      const onBackPress = () => {
        return true;
      };
      BackHandler.addEventListener("hardwareBackPress", onBackPress);
      return () => {
        BackHandler.removeEventListener("hardwareBackPress", onBackPress);
      };
    }, [])
  );
  useScrollToTop(scrollRef);
  const handleLearnMorePress = async () => {
    analyticsService.track({
      event: "MVP_rewards_contest_details_clicked",
      userId: loggedInUserId,
    });
    openUrlWithBrowser(prizeURI);
  };

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      "keyboardDidShow",
      (event: any) => {
        if (textInput.current) {
          scrollToCurrentInput(textInput, event.endCoordinates.height);
        }
      }
    );
    return () => {
      keyboardDidShowListener.remove();
    };
  }, []);

  const scrollToCurrentInput = (
    inputRef: React.RefObject<TextInput>,
    keyboardHeight: number
  ) => {
    if (inputRef.current && scrollRef.current) {
      inputRef.current?.measureLayout(
        scrollRef.current,
        (x, y) => {
          if (y - keyboardHeight < 0) {
            return;
          } else {
            const { height } = Dimensions.get("screen");
            const keyboardScreenY = keyboardHeight;
            let scrollOffsetY = y - keyboardScreenY + (height * 11) / 100;
            scrollRef.current?.scrollTo({
              x: 0,
              animated: true,
              y: scrollOffsetY,
            });
          }
        },
        () => {}
      );
    }
  }; 

  return (
    <View
      style={styles.containerScreen}
    >
      <View style={{ flex: 1 }}>
        <ScrollView showsVerticalScrollIndicator={false} ref={scrollRef}>
          <View style={styles.containerContent}>
            <View style={styles.containerHeaderImage}>
              <Image
                source={require("../../../assets/images/recycled-bag.gif")}
                style={styles.imageHeader}
              />
            </View>
            <View style={styles.title}>
              <Text style={styles.textTitle}>
                {LanguageTranslation("REWARDS_HEADER", language)}
              </Text>
            </View>
            <View style={styles.prize}>
              <View style={styles.containerPrize}>
                <MarkDown
                  description={LanguageTranslation(
                    "REWARDS_PRIZE_DESCRIPTION",
                    language
                  )}
                />
              </View>
            </View>
            <View style={styles.containerBody}>
              <View style={styles.rowHeaderDescription}>
                <Text style={styles.textSubheader}>
                  {LanguageTranslation("REWARDS_SUBHEADER", language)}
                </Text>
                <TouchableOpacity onPress={handleLearnMorePress}>
                  <Text style={styles.link}>
                    {LanguageTranslation("REWARDS_LEARN_MORE", language)}
                  </Text>
                </TouchableOpacity>
              </View>
              <RewardItem
                icon={<Checkbox />}
                text={LanguageTranslation("REWARDS_BODY_1", language)}
              />
              <RewardItem
                icon={<Checkbox />}
                text={LanguageTranslation("REWARDS_BODY_2", language)}
              />
              <RewardItem
                icon={<Checkbox />}
                text={LanguageTranslation("REWARDS_BODY_3", language)}
              />
              <RewardItem
                icon={<Checkbox />}
                text={LanguageTranslation("REWARDS_BODY_4", language)}
              />
              <RewardItem
                icon={<Checkbox />}
                text={LanguageTranslation("REWARDS_BODY_5", language)}
              />
            </View>
            <View style={styles.invitePlaceholder}>
              <InviteUsers
                buttonText={LanguageTranslation(
                  "COMPOST_MVP_INVITE_CTA",
                  language
                )}
                headerText={LanguageTranslation(
                  "COMPOST_MVP_INVITE_HEADER",
                  language
                )}
                subHeaderText={LanguageTranslation(
                  "COMPOST_MVP_INVITE_BODY",
                  language
                )}
                onInvitePress={() => {
                  analyticsService.track({
                    event: "MVP_rewards_tab_invite_clicked link",
                    userId: loggedInUserId,
                  });
                }}
              />
            </View>
          </View>
        </ScrollView>
      </View>
    </View>
  );
};
export default Reward;
