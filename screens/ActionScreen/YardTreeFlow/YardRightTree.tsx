import React from 'react';
import { ScrollView, TouchableOpacity, Image, Text } from 'react-native';
import Colors from 'constants/Colors';
import Screen from 'components/Screen';
import Button from 'components/Button';
import { images } from 'assets/images';
import { styles } from '../styles';
import { useRecoilState } from 'recoil';
import { LanguageData } from 'services/state';
import { useNavigation } from '@react-navigation/native';

const YardRightTree: React.FC = () => {
  const language = useRecoilState(LanguageData);
  const navigation = useNavigation();

  return (
    <Screen style={styles.rightTreeContainer}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
        <Image source={images.backIcon} style={{ tintColor: Colors.mainlyGreen }} />
      </TouchableOpacity>
      <ScrollView style={styles.screen} contentContainerStyle={styles.rightTreeScroll}>
        <Text style={styles.rightTreeTitle}> Choose the right tree </Text>
        <Text style={styles.rightTreeDes}>
          Consider the mature height of trees, and make sure that it will fit comfortably in your
          available space. Consider the placement in relationship to your power lines, foundations,
          and driveways.
        </Text>
        <Image
          style={styles.rightTreeImage}
          source={require('../../../assets/images/treeValues.png')}
        />
        <Button
          label="BROWSE TREES"
          style={styles.rightTreeBtn}
          onPress={() => navigation.navigate('ChooseMultiTrees')}
        />
      </ScrollView>
    </Screen>
  );
};
export default YardRightTree;
