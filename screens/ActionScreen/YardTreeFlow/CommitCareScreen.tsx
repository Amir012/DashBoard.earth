import React, { useState } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import BackArrow from 'assets/svg/back-dark.svg';
import Colors from 'constants/Colors';
import { styles } from '../styles';
// import CheckBox from 'react-native-check-box';
import Input from 'components/Input';
import { LanguageTranslation } from 'utils/LanguageData';
import { useRecoilState } from 'recoil';
import { LanguageData } from 'services/state';
import Button from 'components/Button';

interface Props {}

const CommitCareScreen: React.FC<Props> = ({ navigation, route }) => {
  const [checked, setChecked] = useState(false);
  const [name, setName] = useState('');
  const language = useRecoilState(LanguageData);
  const backNavigation = () => {
    navigation.goBack();
  };
  return (
    <SafeAreaView style={styles.commitMain}>
      <ScrollView style={styles.commitScroll}>
        <TouchableOpacity
          onPress={backNavigation}
          style={styles.commitBackButton}
        >
          <BackArrow />
        </TouchableOpacity>
        <Text style={styles.commitTitle}>Commit to Care</Text>
        <Text style={styles.commitSubTitle}>
          I agree to care for my new tree
        </Text>
        <Text style={styles.commitDes}>
          I promise to plant, take care, and watch them grow strong and healthy!
          I will plant them at the address I have provided, and I agree to allow
          a program representative access to check on the health of my tree.
        </Text>
        <View style={styles.commitRowView}>
          {/* <CheckBox
            onClick={() => (checked ? setChecked(false) : setChecked(true))}
            isChecked={checked}
            checkBoxColor={Colors.boldGreenGround}
          /> */}
          <Text style={styles.commitAgreeText}>
            Yes, I agree to the terms of care.
          </Text>
        </View>
        <Input
          label={'Type your name to sign'}
          inputStyle={styles.commitInput}
          value={name}
          onChangeText={setName}
          colorProp={Colors.black}
          autoCapitalize='none'
        />
      </ScrollView>
      <Button
        style={styles.commitButton}
        label={'Submit Order'}
        onPress={() => navigation.navigate('YardCongratsScreen')}
      />
    </SafeAreaView>
  );
};
export default CommitCareScreen;
