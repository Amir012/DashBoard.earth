import { View, Text } from "react-native";
import Globe from "../../../../assets/svg/Globe.svg";
import Checkmark from "../../../../assets/svg/Checkmark.svg";
import Cabby from "../../../../assets/svg/Cabby.svg";
import PrimaryButton from "../../../../screens/HelmRedesign/components/PrimaryButton";

const Welcome1 = ({
  firstDescriptionText,
  secondDescriptionText,
  thridDescriptionText,
  continueButtonText,
}) => {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: "#F2F1EF",
      }}
    >
      <View style={{ flex: 1, justifyContent: "center" }}>
        <View
          style={{
            height: 330,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <View style={{ height: 330, width: 247 }}>
            <Cabby style={{ top: 0, left: 0, position: "absolute" }} />
            <Globe
              style={{
                top: 45,
                position: "absolute",
              }}
            />
          </View>
        </View>
        <View
          style={{
            justifyContent: "center",
            alignItems: "center",
            paddingTop: 40,
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <View>
              <Checkmark />
            </View>
            <View style={{ paddingLeft: 12 }}>
              <Text
                style={{
                  fontFamily: "gilroy-extrabold",
                  fontSize: 24,
                  fontWeight: "800",
                  lineHeight: 26.4,
                }}
              >
                {firstDescriptionText}
              </Text>
            </View>
          </View>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <View>
              <Checkmark />
            </View>
            <View style={{ paddingLeft: 15 }}>
              <Text
                style={{
                  fontFamily: "gilroy-extrabold",
                  fontSize: 24,
                  fontWeight: "800",
                  lineHeight: 26.4,
                }}
              >
                {secondDescriptionText}
              </Text>
            </View>
          </View>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <View>
              <Checkmark />
            </View>
            <View style={{ paddingLeft: 15 }}>
              <Text
                style={{
                  fontFamily: "gilroy-extrabold",
                  fontSize: 24,
                  fontWeight: "800",
                  lineHeight: 26.4,
                }}
              >
                {thridDescriptionText}
              </Text>
            </View>
          </View>
        </View>
      </View>
      <View style={{ flexDirection: "row", paddingBottom: 20 }}>
        <View style={{ paddingRight: 6 }}>
          <View
            style={{
              backgroundColor: "#70BB67",
              width: 24,
              height: 6,
              borderRadius: 54,
            }}
          />
        </View>
        <View
          style={{
            backgroundColor: "#70BB67",
            width: 6,
            height: 6,
            borderRadius: 54,
          }}
        />
      </View>
      <View style={{ width: "100%", paddingHorizontal: 20 }}>
        <PrimaryButton onPress={() => {}} titleText={continueButtonText} />
      </View>
    </View>
  );
};

export default Welcome1;
