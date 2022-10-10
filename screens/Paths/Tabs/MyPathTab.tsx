import Colors from 'constants/Colors';
import React, { useState } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  FlatList,
  Image,
  TouchableOpacity,
} from 'react-native';
import { ProgressBar } from 'react-native-paper';
import { DummyData } from 'utils/DummyData';
import { styles } from './styles';
import AttentionBell from 'assets/svg/attentionBell.svg';
import HideIcon from 'assets/svg/hideIcon.svg';
import Button from 'components/Button';
import PathFooter from '../Components/PathFooter';

const MyPathTab = ({ navigation }) => {
  const [data, setData] = useState(DummyData);

  const handleFooter = () => {
    console.log('handle Footer');
  };

  const handleShow = (index, item) => {
    let emptyArray = data;
    emptyArray[index] = { ...item, complete: !item?.complete };
    setData([...emptyArray]);
  };
  return (
    <SafeAreaView style={styles.myPathMain}>
      <ScrollView
        style={styles.myPathScroll}
        bounces={false}
        showsVerticalScrollIndicator={false}
      >
        <FlatList
          data={data}
          contentContainerStyle={{ marginBottom: 16 }}
          bounces={false}
          keyExtractor={(item: { id: string }) => item.id}
          showsVerticalScrollIndicator={false}
          ListFooterComponent={<PathFooter onPress={handleFooter} />}
          renderItem={({ item, index }: any) => (
            <>
              {item?.complete ? (
                <View style={styles.myPathContainerOne}>
                  <View
                    style={{
                      backgroundColor: Colors.warmNeutralGround,
                      borderRadius: 10,
                    }}
                  >
                    <Text style={styles.myPathHideTitle} numberOfLines={1}>
                      {item?.next}
                    </Text>
                    <Text style={styles.myPathHideDes} numberOfLines={1}>
                      {'With City Plant'}
                    </Text>
                  </View>
                  <View style={styles.myPathHideRowView}>
                    <Text style={styles.myPathCompletedText}>
                      {'Completed'}
                    </Text>
                    <TouchableOpacity
                      onPress={() => handleShow(index, item)}
                      style={styles.myPathHideButtonOne}
                    >
                      <Text style={styles.myPathHideBtnText}>{'Show'}</Text>
                      <HideIcon />
                    </TouchableOpacity>
                  </View>
                </View>
              ) : (
                <View style={styles.myPathContainer}>
                  <Image style={styles.myPathImg} source={item?.image} />
                  <Text style={styles.myPathTitle} numberOfLines={1}>
                    {item?.title}
                  </Text>
                  <View style={{ marginHorizontal: 13 }}>
                    <ProgressBar
                      progress={0.5}
                      color={Colors.yellow}
                      style={styles.myPathProgress}
                    />
                    <View style={styles.myPathSubContainer}>
                      <View style={styles.myPathRowView}>
                        <Text style={styles.myPathNextText} numberOfLines={1}>
                          {item?.next}
                        </Text>
                        <AttentionBell />
                      </View>
                      <Button
                        onPress={() => navigation.navigate('PathOnboarding')}
                        style={styles.myPathButton}
                        label={item?.CTA}
                      />
                    </View>
                  </View>
                  <TouchableOpacity
                    onPress={() => handleShow(index, item)}
                    style={styles.myPathHideButton}
                  >
                    <Text style={styles.myPathHideBtnText}>{'Hide'}</Text>
                    <HideIcon />
                  </TouchableOpacity>
                </View>
              )}
            </>
          )}
        />
      </ScrollView>
    </SafeAreaView>
  );
};
export default MyPathTab;
