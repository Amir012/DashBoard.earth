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
import AntDesign from 'react-native-vector-icons/AntDesign';
import { useRecoilState } from 'recoil';
import { LanguageData } from 'services/state';
import Button from 'components/Button';
import Colors from 'constants/Colors';
import { ActivityIndicator, TextInput } from 'react-native-paper';
import Typography from 'constants/Typography';
import Modal from 'react-native-modal';
import { Content } from 'native-base';

interface Props {}

const ChooseMultiTrees: React.FC<Props> = ({ navigation }) => {
  const language = useRecoilState(LanguageData);
  const [selectedSpecies, setselectedSpecies] = useState('');
  const [visible, setVisible] = useState(false);

  const selectSpecies =
    ({ title, id }: { title: string; id: string }) =>
    () => {
      setVisible(false);
      setselectedSpecies(title);
    };

  const DummyData = [
    {
      id: '1',
      title: 'Tree order 1',
      Detail: [
        {
          id: '1',
          title: 'Select your first tree here',
        },
        {
          id: '2',
          title: 'Select your second tree here',
        },
      ],
    },
    {
      id: '2',
      title: 'Tree order 2',
      Detail: [
        {
          id: '1',
          title: 'Select your first tree here',
        },
        {
          id: '2',
          title: 'Select your second tree here',
        },
      ],
    },
    {
      id: '3',
      title: 'Tree order 3',
      Detail: [
        {
          id: '1',
          title: 'Select your first tree here',
        },
        {
          id: '2',
          title: 'Select your second tree here',
        },
      ],
    },
  ];

  const data = [
    {
      id: '1',
      title: 'Test',
    },
    {
      id: '2',
      title: 'Test',
    },
    {
      id: '3',
      title: 'Test',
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
        <Text style={styles.commitTitle}>Choose your tree</Text>
        <FlatList
          data={DummyData}
          keyExtractor={(item: { id: string }) => item.id}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }: any) => (
            <View style={{ marginHorizontal: 26, marginTop: 40 }}>
              <Text style={styles.multiTreeTitle}>{item?.title}</Text>
              <FlatList
                data={item?.Detail}
                keyExtractor={(item: { id: string }) => item.id}
                showsVerticalScrollIndicator={false}
                renderItem={({ item }: any) => (
                  <TextInput
                    mode="outlined"
                    style={[styles.multiTreeInput, Typography.Bodybold]}
                    right={
                      <TextInput.Icon
                        name={() => <AntDesign name="caretdown" color="#5F6368" size={12} />}
                        onPress={() => navigation.navigate('YardAvailableTrees')}
                      />
                    }
                    value={selectedSpecies}
                    placeholder={item?.title}
                    placeholderTextColor={Colors.black}
                    editable={false}
                    theme={{
                      colors: {
                        primary: Colors.boldBlue,
                        text: Colors.black,
                        background: Colors.warmNeutralGround,
                        placeholder: Colors.iconGray,
                      },
                    }}
                  />
                )}
              />
            </View>
          )}
        />
        <Modal isVisible={visible} onDismiss={() => setVisible(false)}>
          <View style={styles.modal}>
            <Content keyboardShouldPersistTaps="handled">
              {data?.map(({ title, id }, key) => (
                <>
                  <TouchableOpacity
                    style={styles.buttonSelection}
                    key={key}
                    onPress={selectSpecies({ title, id })}
                  >
                    <Text style={styles.children}>{title}</Text>
                  </TouchableOpacity>
                  <View style={{ borderColor: '#212121', borderWidth: 0.5 }} />
                </>
              ))}
            </Content>
          </View>
        </Modal>
      </ScrollView>
      <View style={{ height: 96, justifyContent: 'center' }}>
        <Button
          style={styles.multiTreeButton}
          label={'BUTTON COPY'}
          onPress={() => navigation.navigate('GreatPicksScreen')}
        />
      </View>
    </SafeAreaView>
  );
};
export default ChooseMultiTrees;
