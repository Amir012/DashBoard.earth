import React from 'react';
import { ScrollView, TouchableOpacity, Text, View, FlatList } from 'react-native';
import Cross from 'assets/svg/cross.svg';
import Colors from 'constants/Colors';
import Button from 'components/Button';
import { mdStyles, styles } from '../styles';
import { useRecoilValue } from 'recoil';
import { LanguageData } from 'services/state';
import { default as ProgressImage } from 'react-native-image-progress';
import Markdown from 'react-native-markdown-renderer';
import { ActivityIndicator } from 'react-native-paper';
import { LanguageTranslation } from 'utils/LanguageData';

const YardAvailableTrees = ({label, species, onPress, setVisible}) => {
  const language = useRecoilValue(LanguageData);

  const handleBack = () => {
    setVisible(false);
  };

  const handleSubmit = (item) => {
    setVisible(false);
    onPress(item);
  };

  return (
    <View style={styles.rightTreeContainer}>
      <TouchableOpacity style={styles.popupCrossIcon} onPress={handleBack}>
        <Cross />
      </TouchableOpacity>
      <Text style={styles.popupTitle}>{label}</Text>
      <ScrollView
        style={styles.screen}
        bounces={false}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ flexGrow: 1, backgroundColor: Colors.warmNeutralGround }}
      >
        <FlatList
          data={species || []}
          contentContainerStyle={{ paddingBottom: 33 }}
          showsVerticalScrollIndicator={false}
          keyExtractor={(item) => item.id}
          renderItem={({ item, index }) => (
            <TouchableOpacity disabled={item?.image?.url && item?.localeStrings?.richDescription ? true : false} onPress={()=> handleSubmit(item)} style={[styles.popupInfoContainer, { backgroundColor: index%2 === 0 ? Colors.warmNeutralGround : Colors.warmNaturalType }]}>
              {item?.image?.url ?
              <ProgressImage
                renderIndicator={() => <ActivityIndicator color={Colors.boldGreenGround} />}
                style={styles.popupImg}
                borderRadius={100}
                source={{ uri: item?.image?.url }}
              />:null}
              <View style={styles.popupDataView}>
                <Text style={styles.popupDataTitle}>{item?.localeStrings?.text}</Text>
                <Markdown style={mdStyles}>{item?.localeStrings?.richDescription}</Markdown>
                {item?.image?.url && item?.localeStrings?.richDescription ?
                <Button
                  label = {LanguageTranslation('SELECT', language)}
                  style={styles.popupBtn}
                  onPress={()=> handleSubmit(item)}
                />:null}
              </View>
            </TouchableOpacity>
          )}
        />
      </ScrollView>
    </View>
  );
};

export default YardAvailableTrees;
