import { useNavigation } from "@react-navigation/native";
import { Progress } from "../Components/HeaderComponent";
import ForkNext from "../Components/NextFork";
import { useMutation } from "@apollo/client";
import { All_Track_Action, CREATE_COMPOST_USER_ACTION } from "modules2/Actions";
import { LoggedInUserId } from "services/state";
import { useRecoilValue } from "recoil";
import { apiClient2 } from "services/api";

interface Props {
  route: any;
}

const EWasteYesOnbarding: React.FC<Props> = ({ route }) => {
  const [createCompostUserAction] = useMutation(CREATE_COMPOST_USER_ACTION, {
    refetchQueries: [All_Track_Action],
  });
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const navigation = useNavigation<any>();

  const onBackPress = () => {
    navigation.goBack();
  };

  const onNextPress = async () => {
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

    const rootNavigation = navigation.getParent();
    rootNavigation?.navigate("BottomNavigation");
  };

  return (
    <ForkNext
      onBackPress={onBackPress}
      onNextPress={onNextPress}
      buttonText={"Continue"}
      headerProgress={Progress.fourthStep}
      bodyText1="Great! You’re helping LA County when you keep electronics out of the landfill and prevent toxic materials from leaching into the environment"
      bodyText2="Let’s find a good place to drop off your e-waste and earn sprouts!"
      headerImageSource={require("assets/images/EWaste-fork1.png")}
    />
  );
};

export default EWasteYesOnbarding;
