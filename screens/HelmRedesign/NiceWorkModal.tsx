import { StackScreenProps } from "@react-navigation/stack";
import { SafeAreaView } from "react-native";
import { useRecoilValue } from "recoil";

import Colors from "constants/Colors";
import { RootStackParamList } from "navigation/HelmRedesign/types";
import { AvatarData } from "services/state";
import { NiceWork } from "./components/NiceWork";

type Props = StackScreenProps<RootStackParamList, "NiceWorkModal">;

export function NiceWorkModal({ route, navigation }: Props) {
  const {
    heading,
    count,
    prizeCardTitle,
    prizeCardDescription,
    buttonText,
    imageUrl,
  } = route.params;

  const avatar = useRecoilValue(AvatarData);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.cream }}>
      <NiceWork
        heading={heading}
        count={count}
        prizeCardTitle={prizeCardTitle}
        prizeCardDescription={prizeCardDescription}
        buttonText={buttonText}
        onPress={() => navigation.goBack()}
        imageUrl={imageUrl ?? avatar.url}
      />
    </SafeAreaView>
  );
}
