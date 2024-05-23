import React from "react";

import { useMutation } from "@apollo/client";
import { useNavigation } from "@react-navigation/native";
import { useRecoilValue } from "recoil";

import { Progress } from "../Components/HeaderComponent";
import ForkNext from "../Components/NextFork";
import { All_Track_Action, CREATE_COMPOST_USER_ACTION } from "modules2/Actions";
import { LoggedInUserId } from "services/state";
import { apiClient2 } from "services/api";

interface Props {
  route: any;
}

const EWasteNoOnbarding: React.FC<Props> = ({ route }) => {
  const [loading, setLoading] = React.useState(false);
  const navigation = useNavigation<any>();
  const [createCompostUserAction] = useMutation(CREATE_COMPOST_USER_ACTION, {
    refetchQueries: [All_Track_Action],
  });
  const loggedInUserId = useRecoilValue(LoggedInUserId);

  const onBackPress = () => {
    navigation.goBack();
  };

  const onNextPress = async () => {
    setLoading(true);
    const { trackId, id } = route.params;

    await createUserAction(trackId, id);
  };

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
    }

    setLoading(false);
    const rootNavigation = navigation.getParent();
    rootNavigation?.navigate("BottomNavigation");
  };

  return (
    <ForkNext
      loading={loading}
      onBackPress={onBackPress}
      onNextPress={onNextPress}
      buttonText={"Continue"}
      headerProgress={Progress.fifthStep}
      bodyText1="Keeping electronics out of the landfill prevents toxic materials from leaching into the environment."
      bodyText2="Next time you have any piled up, we'll help you find the right place to drop off your e-waste and earn rewards."
      headerImageSource={require("../../../../assets/images/EWaste-fork1.png")}
    />
  );
};

export default EWasteNoOnbarding;
