import React, { useCallback, useEffect, useRef, useState } from "react";
import { ScrollView, View, TouchableOpacity, Animated } from "react-native";
import Header from "components/Header";
import TitleText from "components/TitleText";
import Button from "components/Button";
import Colors from "constants/Colors";
import CactusRight from "assets/svg/CactusRight.svg";
import CactusLeft from "assets/svg/CactusLeft.svg";
import MoreInfo from "assets/svg/more_info.svg";
import Screen from "components/Screen";
import Markdown from "react-native-markdown-renderer";
import LearnMoreModal from "components/LearnMoreModal";
import RBSheet from "react-native-raw-bottom-sheet";
import { useRecoilState, useRecoilValue, useSetRecoilState } from "recoil";
import {
  FromYouTab,
  ImpactValue,
  LanguageData,
  userActionState,
  OwnerID
} from "../../services/state";
import { LanguageTranslation } from "utils/LanguageData";
import { countValue } from "screens/ProgramsDetailView/ProgramRefectorFunction";
import { NiceJobQuantitativeMdStyles, styles } from "./styles";
import global from 'services/global'
interface Props {
  route: any;
  navigation: any;
}
const NiceJobCongrats: React.FC<Props> = ({ navigation, route }) => {
  const language = useRecoilValue(LanguageData);
    const ownerId = useRecoilValue(OwnerID);

  const ImpactValues = useRecoilState(ImpactValue);
  const setFromYouTab = useSetRecoilState(FromYouTab);
  const fromYouTab = useRecoilValue(FromYouTab);
  const setUserAction = useSetRecoilState(userActionState);
  const [orderOne, setOrderOne] = useState<any>();
  const [orderTwo, setOrderTwo] = useState<any>();
  const [orderThree, setOrderThree] = useState<any>();
  const sheetRef = useRef<any>();
  let count = ImpactValues[0];
  let impactData: any, isOrg, trackId: any, orgId, navigateToYou: any;
  if (route?.params) {
    navigateToYou = route?.params?.navigateToYou;
    impactData = route?.params?.impact;
    isOrg = route?.params?.isOrg;
    trackId = route?.params?.trackId;
    orgId = route?.params?.orgId;
  }

  useEffect(() => {
    if (impactData) {
      impactData?.action?.impactsByActionImpactActionIdAndImpactId?.nodes?.map(
        (data: any) => {
          data?.dataTags?.map((item: any) => {
            if (item === "order-1") {
              setOrderOne(data);
            } else if (item === "order-2") {
              setOrderTwo(data);
            } else if (item === "order-3") {
              setOrderThree(data);
            }
          });
        }
      );
    }
  }, []);

  const handleGetStarted = useCallback(() => {
    if (trackId || navigateToYou) {
      setUserAction(true);
      if (fromYouTab) {
        navigation.goBack();
        setFromYouTab(false);
      } else {
        if(global.navigation_tap==="HomeScreen"){
          navigation.replace("Root", {
            screen: global.navigation_tap,
            param:{
              ownerId,
              trackId,
            }
          });
        }
        else if(global.navigation_tap==="PathDiscoverScreen"){
          global.meTabClicked=true;
          navigation.replace("Root", {
            screen: LanguageTranslation("NAVBAR_ME_BUTTON", language) || "Me",
            params: {
              screen: "ProgramsDetail",
              params: {
                trackId: trackId,
                // ownerId: orgId,
                trackItem: "",
              },
            },
          });
        }
        else if(global.navigation_tap==="LocalPartners"||global.Programsdetail_navigation==="ProgramsDetail")
         {
          global.Programsdetail_navigation="";
          global.meTabClicked=true;
          navigation.replace("Root", {
            screen: LanguageTranslation("NAVBAR_ME_BUTTON", language) || "Me",
            params: {
              screen: "ProgramsDetail",
              params: {
                trackId: trackId,
                // ownerId: orgId,
                trackItem: "",
              },
            },
          });
        }
        else{
          navigation.navigate(global.navigation_tap, {ownerId, trackId });
        } 
        
      }
    } else {
      setUserAction(true);
      navigation.navigate("ProgramDiscoveryList");
    }
  }, []);

  const handleLearnMore = useCallback(() => {
    navigation.navigate("NiceJobModal", {
      Data: impactData?.action?.impactsByActionImpactActionIdAndImpactId
        ?.nodes[0],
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
      <ScrollView contentContainerStyle={styles.qunatitativeContainer}>
        <Header
          title={LanguageTranslation("nice_job", language)}
          titleStyle={styles.quantitativeHeaderTitle}
        />
        <Animated.View
          style={[
            styles.quantitativeiImageLeft,
            { height: size, width: width },
          ]}
        >
          <CactusLeft style={[{ transform: [{ scale: 1.2 }] }]} />
        </Animated.View>
        <View style={{ flex: 1, justifyContent: "space-between" }}>
          <View>
            <Animated.View
              style={[styles.quantitativeImage, { height: size, width: width }]}
            >
              <CactusRight style={[{ transform: [{ scale: 1.2 }] }]} />
            </Animated.View>
            <TitleText style={styles.quantitativeTitleText}>
              {countValue(ImpactUnitValue) || ""}
            </TitleText>
            <Markdown style={NiceJobQuantitativeMdStyles}>
              {orderOne?.localeStrings?.description ?? ""}
            </Markdown>
            <View style={styles.quantitativeMainContainer}>
              <View style={styles.quantitativeBoxStyle}>
                <TitleText style={styles.quantitativeDailyShower}>
                  {countValue(orderTwo?.impactUnitValue) || ""}
                </TitleText>
                <TitleText
                  style={styles.quantitativeSmallTextTilte}
                  numberOfLines={2}
                >
                  {orderTwo?.localeStrings?.description}
                </TitleText>
              </View>
              <View style={styles.quantitativeBoxStyle}>
                <TitleText style={styles.quantitativeDailyShowerOne}>
                  {countValue(orderThree?.impactUnitValue) || ""}
                </TitleText>
                <TitleText
                  style={styles.quantitativeSmallTextTilte}
                  numberOfLines={2}
                >
                  {orderThree?.localeStrings?.description}
                </TitleText>
              </View>
            </View>
          </View>
          <View style={styles.quantitativeBottomContent}>
            <TouchableOpacity
              style={styles.quantitativeMainContainer}
              onPress={handleLearnMore}
            >
              <TitleText style={styles.MoreInfoText}>
                {LanguageTranslation("more_info", language)}
              </TitleText>
              <MoreInfo style={{ alignSelf: "center" }} />
            </TouchableOpacity>
            <Button
              style={{ backgroundColor: Colors.lightGreen }}
              label={LanguageTranslation("next_action", language)}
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
            Data={
              impactData?.action?.impactsByActionImpactActionIdAndImpactId
                ?.nodes[0]
            }
            onPressBack={() => {
              sheetRef?.current?.close();
            }}
          />
        </RBSheet>
      </ScrollView>
    </Screen>
  );
};
export default NiceJobCongrats;