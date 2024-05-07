import { View, Text, StyleSheet, TouchableOpacity, Image, Linking } from "react-native";
import MarkDown from "../../../components/MarkDown";
import Colors from "../../../constants/Colors";
interface Props {
  cardTitle: string;
  headerTitle: string;
  body?: string;
  map?:boolean;
  OnMapPress?:()=>void;
  MarkDownText?:any;
  mapHeading?:string;
  OnLinkPress?: (url: string) => void;
  url?:any;
}

const StepCard = ({
  cardTitle,
  headerTitle,
  body,
  map,
  OnMapPress,
  MarkDownText,
  OnLinkPress,
  mapHeading,
  url
}: Props) => {
  if (map) {
    return (
      <>
        <Text style={styles.map} numberOfLines={2}>
          {mapHeading}
        </Text>
        <TouchableOpacity
          style={{ height: 160 }}
          onPress={OnMapPress}
        >
          <Image
            source={require("../../../assets/images/MapImage.png")}
            style={{ height: 160, width: "100%", borderRadius: 17 }}
          />
        </TouchableOpacity>
      </>
    );
  } else {
    return (
      <View style={styles.container}>
        <View>
          <Text style={styles.title}>{cardTitle}</Text>
          <View style={MarkDownText?styles.header:styles.withoutmarkdownheading}>
            <Text style={styles.headerTitleText}>{headerTitle}</Text>
          </View>
          {MarkDownText ? (
           <View style={{paddingHorizontal:12}}>
            <MarkDown
              description={MarkDownText}
              onLinkPress={(url) => OnLinkPress && OnLinkPress(url)}
            /></View>
          ) : null}
          {body ? (
            <View>
              <Text style={styles.bodyText}>{body}</Text>
            </View>
          ) : null}
        </View>
        {url?
          (<View style={styles.url}>
            <TouchableOpacity onPress={()=>OnLinkPress()}>
            <Text style={[styles.urlText]}>{url}</Text>
            </TouchableOpacity>
            
          </View>):null}
      </View>
    );
  }
};

const styles = StyleSheet.create({
  bodyText: {
    color: "#253837",
    fontFamily: "gilroy-medium",
    fontSize: 14,
    fontWeight: "500",
    lineHeight: 16.8,
  },
  urlText: {
    color: Colors.fff_white,
    fontFamily: "gilroy-medium",
    fontSize: 14,
    fontWeight: "500",
    textDecorationLine:'underline',
    lineHeight: 16.8,
  },
  headerTitleText: {
    color: "#253837",
    fontFamily: "gilroy-bold",
    fontSize: 18,
    fontWeight: "700",
    lineHeight: 21.6,
  },
  header: {
    paddingTop: 4,
    paddingHorizontal:12,
  },
  withoutmarkdownheading: {
    paddingTop: 4,
    paddingHorizontal:12,
    paddingBottom:12,
  },
  title: {
    color: "#253837",
    fontSize: 14,
    fontFamily: "gilroy-semibold",
    fontWeight: "600",
    lineHeight: 16.8,
    paddingHorizontal:12,
  },
  container: {
    backgroundColor: "#EEEFEF",
    borderRadius: 8,
    width: "100%",
    paddingTop: 12,
  },
  map:{
    marginVertical:8,
    paddingHorizontal:"2%",
    fontFamily: "gilroy-semibold",
    fontSize: 16,
    lineHeight:19.2,
    fontWeight: "700",
    color:Colors.primaryGround900,
  },
  url:{
    height:40,
    width:'100%',
    justifyContent:'center',
    paddingHorizontal:12,
    backgroundColor:Colors.primaryGround900,
    borderBottomEndRadius: 8,
    borderBottomStartRadius:8
  },
});

export default StepCard;