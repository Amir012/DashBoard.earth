import { View, Text, StyleSheet, TouchableOpacity, Image, Linking } from "react-native";
import MarkDown from "components/MarkDown";
interface Props {
  cardTitle: string;
  headerTitle: string;
  body?: string;
  map?:boolean;
  OnMapPress?:()=>void;
  MarkDownText?:any;
  OnLinkPress?: (url: string) => void;
}

const StepCard = ({ cardTitle, headerTitle, body,map,OnMapPress,MarkDownText,OnLinkPress }: Props) => {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.title}>{cardTitle}</Text>
        <View style={styles.header}>
          <Text style={styles.headerTitleText}>{headerTitle}</Text>
        </View>
        {MarkDownText?(
          <MarkDown description={MarkDownText} onLinkPress={(url) => OnLinkPress && OnLinkPress(url)}/>
        ):null}
        {body ? (
          <View>
            <Text style={styles.bodyText}>{body}</Text>
          </View>
        ) : null}
       {map && (
          <TouchableOpacity style={{marginTop:5,marginBottom:5,height:160}} onPress={OnMapPress}>
            <Image source={require('../../../assets/images/MapImage.png')} style={{ height: 160, width: '100%', borderRadius: 17 }}/>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  bodyText: {
    color: "#253837",
    fontFamily: "gilroy-medium",
    fontSize: 14,
    fontWeight: "500",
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
  },
  title: {
    color: "#253837",
    fontSize: 14,
    fontWeight: "600",
    lineHeight: 16.8,
  },
  container: {
    backgroundColor: "#EEEFEF",
    borderRadius: 8,
    width: "100%",
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
});

export default StepCard;
