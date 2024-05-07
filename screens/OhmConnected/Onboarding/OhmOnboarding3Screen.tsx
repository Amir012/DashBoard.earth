import { LanguageTranslation } from "utils/LanguageData";
import OhmOnboarding3 from "../components/OhmOnboarding3";
import { useRecoilState, useRecoilValue } from "recoil";
import { LanguageData, LoggedInUserId, setEnergyBill } from "services/state";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import Colors from "constants/Colors";
import { analyticsService } from "../../../services/analytics";
import { useState } from "react";
import { useMutation } from "@apollo/client";
import { CREATE_COMPOST_USER_ACTION, GET_USER_ACTIONS } from "modules/Actions";
import { apiClient2 } from "services/api";

const OhmOnboarding3Screen = () => {
  const language = useRecoilValue(LanguageData);
  const navigation = useNavigation<any>();
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const [OHMLoading,setOHMLoading]=useState(false);
  const [createOhmConnectUserAction] = useMutation(CREATE_COMPOST_USER_ACTION);
  const EnergyBillValue = useRecoilValue(setEnergyBill);
  const onBackPress = () => {
    navigation.goBack();
  };

  const onNextPress = () => {
    setOHMLoading(true)
    analyticsService.track({
      event: "clicked_next_ohmconnect_onboarding_3",
      userId: loggedInUserId,
    });
    createTrackMembership(EnergyBillValue)
    
  };
  const createTrackMembership = async (data: any) => {
         createOhmConnectUserAction({
          variables: {
            trackId: data?.trackId,
           userId: loggedInUserId,
           actionId: data?.id,
          },
           client:apiClient2,
          refetchQueries: [
            GET_USER_ACTIONS,
          ],
        }).then((res)=>{
        setOHMLoading(false);
        console.log(JSON?.stringify(res,null,2))
        navigation.navigate("OhmConnectStepsScreen",res);
       });
 };
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.white }}>
      <OhmOnboarding3
        bodyText={
          LanguageTranslation("OHMCONNECT_ONBOARDING_3_BODY", language) ??
          "Utility providers pay OhmConnect for those savings, and then OhmConnect passes along those payments to participants like you!"
        }
        continueText={
          LanguageTranslation("OHMCONNECT_ONBOARDING_3_CTA", language) ??
          "Continue"
        }
        titleText={LanguageTranslation(
          "OHMCONNECT_ONBOARDING_3_HEADER",
          language
        ) ?? "How it works"}
        language={language}
        loading={OHMLoading}
        onBackPress={onBackPress}
        onNextPress={onNextPress}
      />
    </SafeAreaView>
  );
};

export default OhmOnboarding3Screen;
