import React, { useState } from 'react';
import { View, Text, SafeAreaView, TouchableOpacity, ScrollView, Image } from 'react-native';
import BackArrow from 'assets/svg/back-dark.svg';
import { styles } from '../styles';
import { LanguageTranslation } from 'utils/LanguageData';
import { useRecoilState } from 'recoil';
import { LanguageData } from 'services/state';
import Button from 'components/Button';

interface Props {}

const YardCongratsScreen: React.FC<Props> = ({ navigation }) => {
  const language = useRecoilState(LanguageData);
  const backNavigation = () => {
    navigation.goBack();
  };
  return (
    <SafeAreaView style={styles.congratsMain}>
      <ScrollView style={styles.congratsScroll}>
        <TouchableOpacity onPress={backNavigation} style={styles.commitBackButton}>
          <BackArrow />
        </TouchableOpacity>
        <Text style={styles.congratsTitle}>
          Congrats! Your order has been placed with our partner City Plants.
        </Text>
        <View style={{ marginHorizontal: 26, marginTop: 38 }}>
          <Image
            source={require('../../../assets/images/TreeShade.png')}
            style={styles.congratsImg}
            resizeMode="contain"
          />
        </View>
        <Text style={styles.congratsDes}>
          City Plants will reach out to you within 2-3 months when your tree order is ready for
          delivery. While you wait, you can plan for your tree’s arrival by learning how to plant
          and care for your tree!
        </Text>
        <Button style={styles.congratsButton} type={'primary'} label={'GOT IT'} 
        onPress={()=> navigation.navigate("ProgramDiscoveryList")}
         />
      </ScrollView>
    </SafeAreaView>
  );
};
export default YardCongratsScreen;
