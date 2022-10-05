import Colors from 'constants/Colors';
import Typography from 'constants/Typography';
import React from 'react';
import {
  View,
  StyleSheet,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import Button from 'components/Button';
import BackDark from 'assets/svg/back.svg';
import { useRecoilState } from 'recoil';
import { LanguageData } from 'services/state';
import { LanguageTranslation } from 'utils/LanguageData';

const LeaderActionResponse: React.FC<Props> = ({ navigation, route }) => {
  const screen = route.params.params;
  const language = useRecoilState(LanguageData);

  const styles = StyleSheet.create({
    main: {
      flex: 1,
      marginTop: 35,
      backgroundColor:
        screen === 'Success' ? Colors.boldBlue : Colors.secondrySkyGround,
    },
    headerTitle: {
      marginTop: 70,
      color:
        screen === 'Success' ? Colors.warmNaturalType : Colors.primaryGround900,
      textAlign: 'center',
      marginHorizontal: 26,
    },
    backButton: {
      paddingLeft: 26,
      marginTop: 26,
    },
    description: {
      color:
        screen === 'Success' ? Colors.warmNaturalType : Colors.primaryGround900,
      paddingHorizontal: 26,
      marginTop: 20,
    },
    image: {
      height: 450,
      width: '100%',
      marginTop: 26,
    },
    btn: {
      backgroundColor: Colors.activeButtonColor,
      marginTop: 40,
      marginHorizontal: 29,
      marginBottom: 62,
      alignSelf: 'center',
    },
  });

  return (
    <View
      style={{
        flex: 1,
        backgroundColor:
          screen === 'Success' ? Colors.boldBlue : Colors.secondrySkyGround,
      }}
    >
      <ScrollView style={styles.main} showsVerticalScrollIndicator={false}>
        <Text style={[styles.headerTitle, Typography.Headinglarge]}>
          {screen === 'Success'
            ? LanguageTranslation('VERIFIED', language[0])
            : LanguageTranslation('REJECTED', language[0])}
        </Text>
        <Text style={[styles.description, Typography.Bodybold]}>
          {screen === 'Success'
            ? LanguageTranslation(
                'ACTION_VERIFICATION_CONFIRMATION',
                language[0]
              )
            : LanguageTranslation(
                'ACTION_VERIFICATION_REJECT_CONFIRMATION',
                language[0]
              )}
        </Text>
        <Image
          style={styles.image}
          resizeMode='cover'
          source={require('../../assets/images/PlantWatering1.5.png')}
        />
        <Button
          style={styles.btn}
          label={LanguageTranslation('BACK_TO_DASHBOARD', language[0])}
          onPress={() => navigation.goBack()}
        />
      </ScrollView>
    </View>
  );
};
export default LeaderActionResponse;
