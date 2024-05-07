import React from "react";
import { View, Text, StyleSheet } from "react-native";
import Typography from "constants/Typography";
import Colors from "constants/Colors";
interface OrderedListProps {
  items?: string[];
  NumberStyle:boolean;
}

const OrderedList: React.FC<OrderedListProps> = ({ items,NumberStyle }) => {
  return (
    <View style={styles.container}>
      {items?.map((item, index) => (
        <View key={index} style={styles.rowDescription}>
          <Text style={NumberStyle?styles.NumberStyle:styles.number}>{index + 1}.</Text>
          <View style={styles.description}>
            <Text numberOfLines={3} style={styles.textDescription}>
              {item}
            </Text>
          </View>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 8,
  },
  rowDescription: {
    flexDirection: "row",
    marginTop: 16,
  },
  NumberStyle:{
    paddingTop:2,
    paddingRight: 24,
    ...Typography.gilroy_medium24_line,
    color:Colors.primaryGround900,
  },
  number:{
    alignSelf:"center",
    paddingTop:5,
    paddingRight: 24,
    ...Typography.gilroy_medium24_line,
    color:Colors.primaryGround900,
  },
  textPrizeDescription: {
    fontSize: 16,
    fontFamily: "gilroy-bold",
    fontWeight: "800",
    lineHeight: 22.4,
    color: "#253837",
    textAlign: "center",
  },
  description: {
    flexShrink: 1,
  },
  textDescription: {
    color: "#253837",
    ...Typography.giloryMedium_16_line21,
  },
});

export default OrderedList;
