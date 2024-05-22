import { SafeAreaView } from "react-native";
import { StackScreenProps } from "@react-navigation/stack";

import { NiceWork } from "./components/NiceWork";
import { RootStackParamList } from "navigation/HelmRedesign/types";
import Colors from "constants/Colors";

type Props = StackScreenProps<RootStackParamList, "NiceWorkModal">;

export function NiceWorkModal({ route, navigation }: Props) {
  const { heading, count, prizeCardTitle, prizeCardDescription, buttonText } =
    route.params;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.cream }}>
      <NiceWork
        heading={heading}
        count={count}
        prizeCardTitle={prizeCardTitle}
        prizeCardDescription={prizeCardDescription}
        buttonText={buttonText}
        onPress={() => navigation.goBack()}
      />
    </SafeAreaView>
  );
}
