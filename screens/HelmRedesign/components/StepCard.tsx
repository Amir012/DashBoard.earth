import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";

import MarkDown from "../../../components/EWasteMarkDown";
import Colors from "constants/Colors";
import Typography from "constants/Typography";

interface Props {
  cardTitle: string;
  headerTitle?: string;
  map?: boolean;
  MarkDownText?: any;
  url?: string;
  OnMapPress?: () => void;
  onLinkPress?: (url: string) => boolean;
}

const StepCard = ({
  cardTitle,
  headerTitle,
  map,
  OnMapPress,
  MarkDownText,
  onLinkPress,
  url,
}: Props) => {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.title}>{cardTitle}</Text>
        {headerTitle && (
          <View
            style={MarkDownText ? styles.header : styles.withoutmarkdownheading}
          >
            <Text style={styles.headerTitleText}>{headerTitle}</Text>
          </View>
        )}
        {MarkDownText && (
          <View style={{ paddingHorizontal: 2 }}>
            <MarkDown
              description={MarkDownText}
              onLinkPress={(url) => (onLinkPress ? onLinkPress(url) : false)}
            />
          </View>
        )}
      </View>
      {url && onLinkPress && (
        <View style={styles.url}>
          <TouchableOpacity onPress={() => onLinkPress(url)}>
            <Text style={styles.urlText}>{url}</Text>
          </TouchableOpacity>
        </View>
      )}
      {map && (
        <TouchableOpacity style={{ height: 140 }} onPress={OnMapPress}>
          <Image
            source={require("assets/images/MapImage.png")}
            style={styles.mapImage}
            resizeMode="stretch"
          />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  urlText: {
    color: Colors.black,
    ...Typography.gilroy_semibold_20_24,
    textDecorationLine: "underline",
  },
  headerTitleText: {
    color: Colors.black,
    paddingTop: 6,
    ...Typography.giloryExtraBold_20_line22,
  },
  header: {
    paddingTop: 4,
    paddingHorizontal: 2,
  },
  withoutmarkdownheading: {
    paddingTop: 4,
    paddingHorizontal: 2,
    paddingBottom: 12,
  },
  title: {
    color: Colors.black,
    ...Typography.giloryExtraBold_20_line22,
    paddingHorizontal: 2,
  },
  container: {
    borderRadius: 8,
    width: "100%",
    paddingTop: 12,
  },
  url: {
    paddingTop: 15,
    width: "100%",
    justifyContent: "center",
    paddingHorizontal: 2,
  },
  mapImage: {
    height: 140,
    width: "98%",
    borderRadius: 17,
  },
});
export default StepCard;
