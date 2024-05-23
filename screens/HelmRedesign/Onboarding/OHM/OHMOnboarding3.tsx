import { Progress } from "../Components/HeaderComponent";
import { useNavigation } from "@react-navigation/native";
import ForkNext from "../Components/NextFork";
import { StackScreenProps } from "@react-navigation/stack";
import { useRecoilValue } from "recoil";
import { CREATE_COMPOST_USER_ACTION } from "modules2/Actions";
import { OHMNavigatorParamList } from "navigation/HelmRedesign/types";
import { apiClient2 } from "services/api";
import { LanguageData, LoggedInUserId } from "services/state";
import { LanguageTranslation } from "utils/LanguageData";
import { useMutation } from "@apollo/client";
import React from "react";
type Props = StackScreenProps<OHMNavigatorParamList, "OHMOnboarding3">;
const OHMOnbarding3: React.FC<Props> = ({ route }) => {
  const language = useRecoilValue(LanguageData);
  const navigation = useNavigation<any>();
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const [createCompostUserAction] = useMutation(CREATE_COMPOST_USER_ACTION);
  const [loading, setLoading] = React.useState(false);
  const onBackPress = () => {
    navigation.goBack();
  };

  const onNextPress = React.useCallback(async () => {
    setLoading(true);
    const { trackId, id } = route.params;

    await createUserAction(trackId, id);
    setLoading(false);
  }, [route.params]);

  const createUserAction = async (trackId: any, actionId: any) => {
    try {
      await createCompostUserAction({
        variables: {
          trackId,
          userId: loggedInUserId,
          actionId,
        },
        client: apiClient2,
      });
    } catch (error) {
      alert(JSON?.stringify(error, null, 2));
      setLoading(false);
    }
    navigation.navigate("OHMOnboarding3", route?.params);
  };
  return (
    <ForkNext
      loading={loading}
      onBackPress={onBackPress}
      onNextPress={onNextPress}
      buttonText={"Continue"}
      headerProgress={Progress.fifthStep}
      bodyText1="Utility providers pay OhmConnect for those savings, and then OhmConnect passes along those payments to participants like you!"
      titleText="How it works"
      headerImageSource={require("../../../../assets/images/Ohm1.png")}
    />
  );
}
export default OHMOnbarding3;