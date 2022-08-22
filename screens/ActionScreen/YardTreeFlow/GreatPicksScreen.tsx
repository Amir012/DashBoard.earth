import React, { useState } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Image,
  FlatList,
} from 'react-native';
import BackArrow from 'assets/svg/back-dark.svg';
import { styles } from '../styles';
import { LanguageTranslation } from 'utils/LanguageData';
import { useRecoilState } from 'recoil';
import { LanguageData } from 'services/state';
import Button from 'components/Button';
import Colors from 'constants/Colors';
import { images } from 'assets/images';

interface Props {}

const GreatPicksScreen: React.FC<Props> = ({ navigation }) => {
  const language = useRecoilState(LanguageData);

  const DummyData = [
    {
      id: '1',
      title: 'Tree order 1',
      Detail: [
        {
          id: '1',
          title: 'Preference 1 tree name here Species name  here',
          img: require('../../../assets/images/userPic.png'),
        },
        {
          id: '2',
          title: 'Preference 2 tree name here Species name  here',
          img: require('../../../assets/images/userPic.png'),
        },
      ],
    },
    {
      id: '2',
      title: 'Tree order 2',
      Detail: [
        {
          id: '1',
          title: 'Preference 1 tree name here Species name  here',
          img: require('../../../assets/images/userPic.png'),
        },
        {
          id: '2',
          title: 'Preference 2 tree name here Species name  here',
          img: require('../../../assets/images/userPic.png'),
        },
      ],
    },
    {
      id: '3',
      title: 'Tree order 3',
      Detail: [
        {
          id: '1',
          title: 'Preference 1 tree name here Species name  here',
          img: require('../../../assets/images/userPic.png'),
        },
        {
          id: '2',
          title: 'Preference 2 tree name here Species name  here',
          img: require('../../../assets/images/userPic.png'),
        },
      ],
    },
  ];

  const backNavigation = () => {
    navigation.goBack();
  };
  return (
    <SafeAreaView style={styles.commitMain}>
      <ScrollView style={styles.commitScroll} showsVerticalScrollIndicator={false}>
        <TouchableOpacity onPress={backNavigation} style={styles.commitBackButton}>
          <BackArrow />
        </TouchableOpacity>
        <Text style={styles.commitTitle}>Greak Picks!</Text>
        <FlatList
          data={DummyData}
          bounces={false}
          contentContainerStyle={{ marginTop: 27 }}
          keyExtractor={(item: { id: string }) => item.id}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }: any) => (
            <View style={{ marginHorizontal: 26, marginTop: 13 }}>
              <Text style={styles.multiTreeTitle}>{item?.title}</Text>
              <FlatList
                data={item?.Detail}
                keyExtractor={(item: { id: string }) => item.id}
                showsVerticalScrollIndicator={false}
                renderItem={({ item }: any) => (
                  <View style={styles.picksRowView}>
                    <Image source={item?.img} style={styles.picksImg} />
                    <Text style={styles.subTitle}>{item?.title}</Text>
                    <Image
                      source={images.actionActive}
                      style={{
                        width: 22,
                        height: 22,
                        borderRadius: 100,
                        marginRight: 10,
                        tintColor: Colors.lowContrastGround800,
                      }}
                    />
                  </View>
                )}
              />
              <View
                style={{
                  height: 1,
                  width: '100%',
                  backgroundColor: Colors.iconGray,
                  marginTop: 32,
                }}
              ></View>
            </View>
          )}
        />
      </ScrollView>
      <View style={{ height: 96, justifyContent: 'center' }}>
        <Button style={styles.multiTreeButton} label={'NEXT'} onPress={()=> navigation.navigate("CommitCareScreen")} />
      </View>
    </SafeAreaView>
  );
};
export default GreatPicksScreen;
