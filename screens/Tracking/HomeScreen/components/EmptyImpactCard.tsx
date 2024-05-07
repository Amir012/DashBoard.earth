import React from 'react';
import { View, Text, Image } from 'react-native';
import {styles} from '../styles'
interface props{
    headerText?:String;
    bodyText?:String;
}
const EmptyStateComponent:React.FC<props> = ({  headerText, bodyText }) => {
  return (
    <View style={{ flex: 1 }}>
      <View style={[styles.mainContainer, { height: 324 }]}>
        <View style={styles.ImageContainer}>
          <Image style={styles.Image} source={require("../../../../assets/images/PottedPlant.png")} />
        </View>
        <View style={{ marginTop: 30 }}>
          <Text style={styles.first_card}>{headerText}</Text>
          <Text style={styles.first_card_text_1}>{bodyText}</Text>
        </View>
      </View>
    </View>
  );
};

export default EmptyStateComponent;
