import { View, Text } from "react-native";
import PrimaryButton from "../../../../screens/HelmRedesign/components/PrimaryButton";
import Cabby from "../../../../assets/svg/Cabby.svg";
import Globe from "../../../../assets/svg/Globe.svg";
import ActivityStar from "../../../../assets/svg/ActivityStar.svg";
import ActivityStarBadge from "../../../../assets/svg/ActivityStarBadge.svg";

const Welcome2 = ({
  badgeValue1,
  badgeValue2,
  continueButtonText,
  titleText,
  subTitleText,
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
            paddingHorizontal: 15,
          }}
        >
          <View style={{ flexDirection: "row" }}>
            <View style={{ paddingRight: 16 }}>
              <View
                style={{
                  paddingHorizontal: 15,
                  paddingVertical: 6,
                  backgroundColor: "#FFF",
                  borderRadius: 90,
                  flexDirection: "row",
                }}
              >
                <View style={{ paddingTop: 2, paddingRight: 6 }}>
                  <Text
                    style={{
                      fontFamily: "gilroy-extrabold",
                      fontSize: 20,
                      fontWeight: "900",
                      lineHeight: 20,
                    }}
                  >
                    {badgeValue1}
                  </Text>
                </View>
                <ActivityStar />
              </View>
            </View>

            <View
              style={{
                flexDirection: "row",
                paddingHorizontal: 15,
                paddingVertical: 6,
                backgroundColor: "#FFF",
                borderRadius: 90,
              }}
            >
              <View style={{ paddingTop: 2, paddingRight: 6 }}>
                <Text
                  style={{
                    fontFamily: "gilroy-extrabold",
                    fontSize: 20,
                    fontWeight: "900",
                    lineHeight: 20,
                  }}
                >
                  {badgeValue2}
                </Text>
              </View>
              <ActivityStarBadge />
            </View>
          </View>
        </View>
        <View
          style={{
            justifyContent: "center",
            alignItems: "center",
            paddingTop: 30,
          }}
        >
          <View>
            <Text
              style={{
                fontFamily: "gilroy-extrabold",
                fontSize: 24,
                fontWeight: "800",
                lineHeight: 26.4,
              }}
            >
              {titleText}
            </Text>
          </View>
          <View style={{ paddingTop: 20, width: 300 }}>
            <Text
              style={{
                fontFamily: "gilroy-medium",
                fontSize: 20,
                fontWeight: "500",
                lineHeight: 22,
                textAlign: "center",
              }}
            >
              {subTitleText}
            </Text>
          </View>
        </View>
      </View>
      <View style={{ flexDirection: "row", paddingBottom: 20 }}>
        <View style={{ paddingRight: 6 }}>
          <View
            style={{
              backgroundColor: "#70BB67",
              width: 6,
              height: 6,
              borderRadius: 54,
            }}
          />
        </View>
        <View
          style={{
            backgroundColor: "#70BB67",
            width: 24,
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

export default Welcome2;
