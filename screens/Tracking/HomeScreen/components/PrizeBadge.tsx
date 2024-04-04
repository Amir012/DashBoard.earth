import { View, Text, ImageBackground, Image } from "react-native";

interface Props {
    headerText: string;
    prizeDescriptionText: string;
}

const PrizeBadge = ({ headerText, prizeDescriptionText }: Props) => {
  return (
    <View
      style={{
        width: "100%",
        height: null,
        aspectRatio: 353 / 308,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <ImageBackground
        source={require("../../../../assets/images/skyBackground.png")}
        style={{
          width: "100%",
          height: "100%",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <View style={{ justifyContent: "center", alignItems: "center" }}>
          <View
            style={{
              position: "absolute",
              width: 90,
              height: 90,
              borderRadius: 90 / 2,
              backgroundColor: "#FFFF",
            }}
          />
          <Image
            source={require("../../../../assets/images/recycled-bag.gif")}
            style={{ width: 82, height: 72 }}
            resizeMode="contain"
          />
        </View>
        <View style={{justifyContent: 'center', alignItems: 'center', paddingTop: 42}}>
          <Text
            style={{
              color: "#FFFF",
              fontFamily: "gilroy-semibold",
              fontSize: 20,
              fontWeight: "600",
              lineHeight: 26,
            }}
          >
            {headerText}
          </Text>
          <Text
            style={{
              color: "#FFFF",
              fontFamily: "gilroy-extrabold",
              fontSize: 24,
              fontWeight: "800",
              lineHeight: 31,
              textAlign: 'center',
              paddingTop: 20
            }}
          >
            {prizeDescriptionText}
          </Text>
        </View>
      </ImageBackground>
    </View>
  );
};

export default PrizeBadge;
