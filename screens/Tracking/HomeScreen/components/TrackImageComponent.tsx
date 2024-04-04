import React from "react";
import {
  View,
  ImageBackground,
  Image,
  Text,
  TouchableOpacity,
  StyleProp,
  ViewStyle,
  ImageSourcePropType,
  TextStyle,
  StyleSheet,
} from "react-native";
import WeeklyLoggedText from "./SocialProof";
import Info from "../../../../assets/svg/Info.svg";
import Colors from "constants/Colors";
import Typography from "constants/Typography";
interface TrackImageProps {
  onInfoPress?: () => void;
  ImageBody: string;
  imageURL: ImageSourcePropType;
  description: string;
  containerStyle?: StyleProp<ViewStyle>;
  headerTextStyle?: StyleProp<TextStyle>;
  filterdata?: any;
  compostCount?: any;
  ImageTitle?: any;
}

const TrackImageComponent: React.FC<TrackImageProps> = ({
  compostCount,
  onInfoPress,
  ImageBody,
  filterdata,
  imageURL,
  description,
  containerStyle,
  headerTextStyle,
  ImageTitle,
}) => {
  return (
    <View style={[styles.Container, containerStyle]}>
      <TouchableOpacity onPress={onInfoPress}>
        <ImageBackground
          source={imageURL}
          style={styles.ImageBackground}
          resizeMode="contain"
        >
          <TouchableOpacity style={styles.Icon} onPress={onInfoPress}>
            <Info fontSize={14} color={"#007569"} />
          </TouchableOpacity>
          <View style={styles.recycle}>
            <Image
              source={require("../../../../assets/images/recycled-bag.gif")}
              style={{ height: 72, width: 82 }}
              resizeMode="contain"
            />
          </View>
          <Text style={styles.titleText}>{ImageTitle}</Text>
          <Text style={[headerTextStyle,styles.LoggedText]} numberOfLines={3}>
            {ImageBody}
          </Text>
        </ImageBackground>
      </TouchableOpacity>
      <View style={{ paddingVertical: 16 }}>
        <WeeklyLoggedText
          filteredData={filterdata}
          compostCount={compostCount}
          Description={description}
        />
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  Container: {
    paddingHorizontal: 20,
    paddingTop: 20,
    backgroundColor: "#E1EFED",
  },
  ImageBackground: {
    height: 308,
    width: "100%",
  },
  Icon: {
    position: "absolute",
    right: 20,
    top: "5%",
  },
  recycle: {
    marginTop: 23,
    alignSelf: "center",
    alignItems: "center",
    height: 90,
    width: 90,
    backgroundColor: "#FFFFFF70",
    borderRadius: 50,
  },
  titleText: {
    marginTop: 16,
    ...Typography.giloryMedium_20_line26,
    color: Colors.white,
    textAlign: "center",
  },
  LoggedText: {
    width: "100%",
    marginTop:10,
    paddingHorizontal: 18,
    color: Colors.white,
    textAlign: "center",
    ...Typography.GiloryEB_27_line_35,
  },
});
export default TrackImageComponent;
