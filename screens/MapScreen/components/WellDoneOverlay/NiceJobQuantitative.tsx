import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ScrollView, View, TouchableOpacity, Animated, StyleSheet } from 'react-native';
import Header from 'components/Header';
import TitleText from 'components/TitleText';
import Button from 'components/Button';
import Colors from 'constants/Colors';
import { RouteProp } from '@react-navigation/native';
import { ParamList } from 'navigation/tabs/types';
import { StackNavigationProp } from '@react-navigation/stack';
import CactusRight from 'assets/svg/CactusRight.svg';
import CactusLeft from 'assets/svg/CactusLeft.svg';
import MoreInfo from 'assets/svg/more_info.svg';
import Screen from 'components/Screen';
import Markdown from 'react-native-markdown-renderer';
import LearnMoreModal from 'components/LearnMoreModal';
import RBSheet from 'react-native-raw-bottom-sheet';
import { useRecoilState, useRecoilValue, useSetRecoilState } from 'recoil';
import { FromYouTab, ImpactValue, LanguageData, userActionState } from '../../../../services/state';
import Typography from 'constants/Typography';
import { LanguageTranslation } from 'utils/LanguageData';
import { countValue } from 'screens/ProgramsDetailView/ProgramRefectorFunction';
interface Props {
  route: RouteProp<ParamList, 'NiceJobCongrats'>;
  navigation: StackNavigationProp<ParamList, 'NiceJobCongrats'>;
}
const NiceJobCongrats: React.FC<Props> = ({ navigation, route }) => {
  const language = useRecoilState(LanguageData);
  const ImpactValues = useRecoilState(ImpactValue);
  const setFromYouTab = useSetRecoilState(FromYouTab);
  const fromYouTab = useRecoilValue(FromYouTab);
  const setUserAction = useSetRecoilState(userActionState);
  const [orderOne, setOrderOne] = useState();
  const [orderTwo, setOrderTwo] = useState();
  const [orderThree, setOrderThree] = useState();
  const sheetRef = useRef();
  let count = ImpactValues[0];
  let impactData, isOrg, trackId, orgId, navigateToYou;
  if (route?.params) {
    navigateToYou = route?.params?.navigateToYou;
    impactData = route?.params?.impact;
    isOrg = route?.params?.isOrg;
    trackId = route?.params?.trackId;
    orgId = route?.params?.orgId;
  }

  useEffect(() => {
    if (impactData) {
      impactData?.action?.impactsByActionImpactActionIdAndImpactId?.nodes?.map((data) => {
        data?.dataTags?.map((item) => {
          if (item === 'order-1') {
            setOrderOne(data);
          } else if (item === 'order-2') {
            setOrderTwo(data);
          } else if (item === 'order-3') {
            setOrderThree(data);
          }
        });
      });
    }
  }, []);

  const handleGetStarted = useCallback(() => {
    if (trackId || navigateToYou) {
      setUserAction(true);
      if (fromYouTab) {
        navigation.goBack();
        setFromYouTab(false);
      } else {
        navigation.replace('ProgramsDetail', { trackId });
      }
    } else {
      setUserAction(true);
      navigation.navigate('ProgramDiscoveryList');
    }
  }, []);

  const handleLearnMore = useCallback(() => {
    navigation.navigate('NiceJobModal', {
      Data: impactData?.action?.impactsByActionImpactActionIdAndImpactId?.nodes[0],
    });
  }, []);
  const [size, setSize] = useState(new Animated.Value(140));
  const [width, setwidth] = useState(new Animated.Value(180));
  const unitValue = orderOne?.impactUnitValue;
  const ImpactUnitValue = count ? unitValue * count : unitValue;
  useEffect(() => {
    Animated.timing(size, {
      toValue: 192,
      duration: 1000,
      useNativeDriver: false,
    }).start();
    Animated.timing(width, {
      toValue: 210,
      duration: 1000,
      useNativeDriver: false,
    }).start();
  }, []);
  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.container}>
        <Header title="Nice Job" titleStyle={[styles.headerTitle, Typography.Headinglarge]} />
        <Animated.View style={[styles.imageLeft, { height: size, width: width }]}>
          <CactusLeft style={[{ transform: [{ scale: 1.2 }] }]} />
        </Animated.View>
        <View style={{ flex: 1, justifyContent: 'space-between' }}>
          <View>
            <Animated.View style={[styles.image, { height: size, width: width }]}>
              <CactusRight style={[{ transform: [{ scale: 1.2 }] }]} />
            </Animated.View>
            <TitleText style={[styles.TitleText, Typography.NumericMedium]}>
              {countValue(ImpactUnitValue) || ''}
            </TitleText>
            <Markdown style={mdStyles}>{orderOne?.localeStrings?.description ?? ''}</Markdown>
            <View style={styles.mainContainer}>
              <View style={styles.BoxStyle}>
                <TitleText style={[styles.dailyShower, Typography.NumericSmall]}>
                  {countValue(orderTwo?.impactUnitValue) || ''}
                </TitleText>
                <TitleText style={[styles.smallTextTilte, Typography.Label]} numberOfLines={2}>
                  {orderTwo?.localeStrings?.description}
                </TitleText>
              </View>
              <View style={styles.BoxStyle}>
                <TitleText style={[styles.dailyShowerOne, Typography.NumericSmall]}>
                  {countValue(orderThree?.impactUnitValue) || ''}
                </TitleText>
                <TitleText style={[styles.smallTextTilte, Typography.Label]} numberOfLines={2}>
                  {orderThree?.localeStrings?.description}
                </TitleText>
              </View>
            </View>
          </View>
          <View style={styles.bottomContent}>
            <TouchableOpacity style={styles.mainContainer} onPress={handleLearnMore}>
              <TitleText style={styles.learnMore}>
                {LanguageTranslation('more_info', language[0])}
              </TitleText>
              <MoreInfo style={{ alignSelf: 'center' }} />
            </TouchableOpacity>
            <Button
              style={{ backgroundColor: Colors.lightGreen }}
              label="next action"
              onPress={handleGetStarted}
            />
          </View>
        </View>
        <RBSheet
          ref={sheetRef}
          height={900}
          openDuration={700}
          customStyles={{ container: { borderRadius: 40 } }}
        >
          <LearnMoreModal
            Data={impactData?.action?.impactsByActionImpactActionIdAndImpactId?.nodes[0]}
            onPressBack={() => {
              sheetRef?.current?.close();
            }}
          />
        </RBSheet>
      </ScrollView>
    </Screen>
  );
};
const mdStyles = StyleSheet.create({
  heading2: {
    fontSize: 15,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    color: Colors.boldGreenGround,
    letterSpacing: 0.5,
    marginBottom: 0,
    paddingHorizontal: 15,
  },
  heading3: {
    fontSize: 13,
    fontWeight: 'bold',
    color: Colors.boldGreenGround,
    letterSpacing: 0.5,
    marginBottom: 0,
    paddingHorizontal: 15,
  },
  list_item: {
    color: 'white',
  },
  text: {
    ...Typography.HeadingMedium,
    color: Colors.primaryGround900,
    paddingHorizontal: 35,
    marginBottom: 0, // DO NOT CHANGE THIS, it breaks the design
  },
});
const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.warmNeutralGround,
    flexGrow: 1,
    justifyContent: 'center',
  },
  mainContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 10,
  },
  headerTitle: {
    color: Colors.mainlyGreen,
    marginTop: 60,
  },
  signInText: {
    fontSize: 18,
    color: Colors.black,
    marginLeft: 45,
    marginRight: 45,
  },
  content: {
    marginVertical: 30,
  },
  image: {
    top: 0,
    right: 0,
    marginRight: -145,
    position: 'absolute',
    resizeMode: 'cover',
  },
  imageLeft: {
    position: 'absolute',
    resizeMode: 'cover',
    marginLeft: 10,
    bottom: -20,
  },
  bottomContent: {
    width: '100%',
    marginVertical: 30,
    paddingHorizontal: 25,
  },
  TitleText: {
    alignSelf: 'center',
    marginTop: 52,
    color: Colors.boldBlue,
  },
  BoxStyle: {
    width: '40%',
    height: '80%',
    margin: 20,
  },
  dailyShower: {
    alignSelf: 'center',
    color: Colors.brown,
  },
  dailyShowerOne: {
    alignSelf: 'center',
    color: Colors.accentYellow,
  },
  smallTextTilte: {
    textAlign: 'center',
    paddingHorizontal: 5,
    color: Colors.primaryGround900,
    textTransform: 'none',
  },
  onboardingText: {
    textAlign: 'center',
    fontSize: 24,
    paddingHorizontal: 40,
    color: Colors.white,
    textTransform: 'none',
  },
  learnMore: {
    fontSize: 20,
    paddingRight: 4,
    color: Colors.boldBlue,
    textTransform: 'none',
    alignSelf: 'center',
  },
});
export default NiceJobCongrats;
