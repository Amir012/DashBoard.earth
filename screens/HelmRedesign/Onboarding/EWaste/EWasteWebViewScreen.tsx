import { StackScreenProps } from "@react-navigation/stack";
import { EWasteNavigatorParamList } from "navigation/HelmRedesign/types";
import { WebViewWithHeader } from "screens/HelmRedesign/components/WebViewWithHeader";

export function EWasteWebViewScreen({
  navigation,
}: StackScreenProps<EWasteNavigatorParamList, "EWasteWebViewScreen">) {
  const onBackPress = () => {
    navigation.goBack();
  };

  return (
    <WebViewWithHeader
      onBackPress={onBackPress}
      heading={"Back to Dashboard.Earth"}
      uri={"https://www.dashboard.earth/ewaste-faq"}
    />
  );
}
