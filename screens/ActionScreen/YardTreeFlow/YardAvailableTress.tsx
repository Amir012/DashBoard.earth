import React from 'react';
import { ScrollView, TouchableOpacity, Image, Text, View, FlatList } from 'react-native';
import Cross from 'assets/svg/cross.svg';
import Colors from 'constants/Colors';
import Button from 'components/Button';
import { styles } from '../styles';
import { useRecoilState } from 'recoil';
import { LanguageData } from 'services/state';
import { useNavigation } from '@react-navigation/native';

const YardAvailableTrees: React.FC = () => {
  const language = useRecoilState(LanguageData);
  const navigation = useNavigation();

  const Data = [
    {
      id: '1',
      title: 'Species Name',
      des: 'Mature Height: 35 feet Water Use: Drought Tolerant Characteristics: Fragrant flowers in spring',
      btn: 'Select',
      img: require('../../../assets/images/organisation.png'),
      clr: Colors.warmNeutralGround,
    },
    {
      id: '2',
      title: 'Species Name',
      des: 'Mature Height: 35 feet Water Use: Drought Tolerant Characteristics: Fragrant flowers in spring',
      btn: 'Select',
      clr: Colors.warmNaturalType,
    },
    {
      id: '3',
      title: 'Species Name',
      des: 'Mature Height: 35 feet Water Use: Drought Tolerant Characteristics: Fragrant flowers in spring',
      btn: 'Select',
      img: require('../../../assets/images/organisation.png'),
      clr: Colors.warmNeutralGround,
    },
    {
      id: '4',
      title: 'Species Name',
      des: 'Mature Height: 35 feet Water Use: Drought Tolerant Characteristics: Fragrant flowers in spring',
      btn: 'Select',
      img: require('../../../assets/images/organisation.png'),
      clr: Colors.warmNaturalType,
    },
    {
      id: '5',
      title: 'Species Name',
      des: 'Mature Height: 35 feet Water Use: Drought Tolerant Characteristics: Fragrant flowers in spring',
      btn: 'Select',
      img: require('../../../assets/images/organisation.png'),
      clr: Colors.warmNeutralGround,
    },
  ];

  const handleBack = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.rightTreeContainer}>
      <TouchableOpacity style={styles.popupCrossIcon} onPress={handleBack}>
        <Cross />
      </TouchableOpacity>
      <Text style={styles.popupTitle}> Available trees</Text>
      <ScrollView
        style={styles.screen}
        bounces={false}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ flexGrow: 1, backgroundColor: Colors.warmNeutralGround }}
      >
        <FlatList
          data={Data}
          contentContainerStyle={{ paddingBottom: 33 }}
          showsVerticalScrollIndicator={false}
          keyExtractor={(item) => item.id}
          renderItem={({ item, index }) => (
            <View style={[styles.popupInfoContainer, { backgroundColor: item?.clr }]}>
              {item?.img ? <Image style={styles.popupImg} source={item?.img} /> : null}
              <View style={styles.popupDataView}>
                <Text style={styles.popupDataTitle}>{item?.title}</Text>
                <Text style={styles.popupDes}>{item?.des}</Text>
                <Button
                  label="select"
                  style={styles.popupBtn}
                  onPress={() => navigation.navigate('GreatPicksScreen')}
                />
              </View>
            </View>
          )}
        />
      </ScrollView>
    </View>
  );
};

export default YardAvailableTrees;
