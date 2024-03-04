import NextButton from "components/NextButton";
import Colors from "constants/Colors";
import React, { useEffect, useRef, useState } from "react";
import {
  ScrollView,
  View,
  Image,
  Text,
  StyleSheet,
  ImageSourcePropType,
  TouchableOpacity,
  Animated,
} from "react-native";
import CustomHeader, {
  Progress,
} from "screens/Tracking/components/HeaderComponent";
import Plus from "../../../assets/svg/Plus.svg";
import Minus from "../../../assets/svg/Minus.svg";
import MarkDown from "components/MarkDown";
import { styles } from "../styles";

interface Props {
  onBackPress: () => void;
  onNextPress: () => void;
  headerImageSource: ImageSourcePropType;
  headerProgress?: Progress;
  headerText1: string;
  list1Text: string;
  answerText1?: string;
  loading?: any;
  list2Text: string;
  answerText2?: string;
  list3Text: string;
  answer3Text?: string;
  onText1Press?: (text1: boolean) => void;
  onText2Press?: (text2: boolean) => void;
  onText3Press?: (text3: boolean) => void;
}

const ForkLast: React.FC<Props> = ({
  onBackPress,
  onNextPress,
  headerText1,
  loading,
  list1Text,
  answerText1,
  list2Text,
  answerText2,
  list3Text,
  answer3Text,
  headerImageSource,
  headerProgress,
  onText1Press,
  onText2Press,
  onText3Press,
}) => {
  const opacity1 = useRef(new Animated.Value(0)).current;
  const opacity2 = useRef(new Animated.Value(0)).current;
  const opacity3 = useRef(new Animated.Value(0)).current;
  const [text1, setText1] = useState(true);
  const [text2, setText2] = useState(true);
  const [text3, setText3] = useState(true);

  useEffect(() => {
    const animation1 = Animated.timing(opacity1, {
      toValue: text1 ? 0 : 1, // Toggle opacity based on text1 state
      duration: 700, // Duration in milliseconds
      useNativeDriver: false, // Set to true for better performance on real devices
    });
    const animation2 = Animated.timing(opacity2, {
      toValue: text2 ? 0 : 1,
      duration: 700,
      useNativeDriver: false,
    });

    const animation3 = Animated.timing(opacity3, {
      toValue: text3 ? 0 : 1,
      duration: 700,
      useNativeDriver: false,
    });
    Animated.parallel([animation1, animation2, animation3]).start();
  }, [text1, text2, text3]);
  
  const handleText1 = () => {
    onText1Press?.(text1);
    setText1(!text1);
  };

  const handleText2 = () => {
    onText2Press?.(text2);
    setText2(!text2);
  };

  const handleText3 = () => {
    onText3Press?.(text3);
    setText3(!text3);
  };

  return (
    <View style={localStyle.container}>
      <CustomHeader onBackPress={onBackPress} headerProgress={headerProgress} />
      <ScrollView style={localStyle.content} bounces={false}>
        <View>
          <Image
            style={localStyle.headerImage}
            source={headerImageSource}
            resizeMode={"stretch"}
          />
        </View>
        <View style={{ flex: 1, marginTop: 10 }}>
          <Text style={[styles.fork_body_3, styles.main_text_fork2]}>
            {headerText1}
          </Text>
          <View style={styles.margin}>
            <TouchableOpacity
              style={styles.main_view}
              onPress={handleText1}
            >
              <Text style={styles.fork3_text1}>{list1Text}</Text>
              {text1 === true ? (
                <Plus style={styles.IconMargin} />
              ) : (
                <Minus style={styles.IconMargin} />
              )}
            </TouchableOpacity>
            {text1 === false ? (
              <Animated.View style={{ opacity: opacity1 }}>
                <View style={styles.margin}>
                  <MarkDown description={answerText1} />
                </View>
              </Animated.View>
            ) : null}
            <View style={styles.bottomLine}></View>
          </View>
        </View>
        <View style={styles.margin}>
          <TouchableOpacity
            style={styles.main_view}
            onPress={handleText2}
          >
            <Text style={styles.fork3_text1}>{list2Text}</Text>
            {text2 === true ? (
              <Plus style={styles.IconMargin} />
            ) : (
              <Minus style={styles.IconMargin} />
            )}
          </TouchableOpacity>
          {text2 === false ? (
            <Animated.View style={{ opacity: opacity2 }}>
              <View style={styles.margin}>
                <MarkDown description={answerText2} />
              </View>
            </Animated.View>
          ) : null}
          <View style={styles.bottomLine}></View>
        </View>
        <View style={styles.margin}>
          <TouchableOpacity
            style={styles.main_view}
            onPress={() => handleText3()}
          >
            <Text style={styles.fork3_text1}>{list3Text}</Text>
            {text3 === true ? (
              <Plus style={styles.IconMargin} />
            ) : (
              <Minus style={styles.IconMargin} />
            )}
          </TouchableOpacity>
          {text3 === false ? (
            <Animated.View style={{ opacity: opacity3 }}>
              <View style={styles.margin}>
                <MarkDown description={answer3Text} />
                <Text style={styles.textDisplay_2}></Text>
              </View>
            </Animated.View>
          ) : null}
        </View>
        <View style={[styles.Button_conatiner, { marginTop: 20 }]}></View>
      </ScrollView>
      <View style={localStyle.nextAction}>
        <NextButton loading={loading} onPress={onNextPress} />
      </View>
    </View>
  );
};

export default ForkLast;

const localStyle = StyleSheet.create({
  additionalContent: {
    paddingTop: 30,
  },
  nextAction: {
    position: "absolute",
    bottom: "2.5%",
    height: 64,
    width: 64,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 50,
    backgroundColor: Colors.primaryGround900,
    end: "6%",
    zIndex: 1,
  },
  title: {
    paddingTop: 30,
  },
  headerImage: {
    height: 183,
    width: "100%",
    borderRadius: 12,
  },
  content: {
    flex: 1,
    paddingTop: 20,
    paddingHorizontal: 20,
    backgroundColor: Colors.white,
  },
  container: {
    backgroundColor: Colors.white,
    flex: 1,
  },
});
