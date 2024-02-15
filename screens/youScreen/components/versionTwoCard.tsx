import React from "react";
import { ScrollView, View } from "react-native";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilState } from "recoil";
import { LanguageData } from "services/state";
import CustomYouButton from "./CustomYouButton";
import Colors from "constants/Colors";

interface Props {
  onPressSavedAction: any;
  onPressAction: any;
  // OnPressPath:any;
}

const VersionTwoCard: React.FC<Props> = ({
  onPressSavedAction,
  onPressAction,
}) => {
  const language = useRecoilState(LanguageData);
  return (
    <View>
      <ScrollView>
        <CustomYouButton
          containerStyle={{ marginTop: 20 }}
          source={require("../../../assets/images/savedAction.png")}
          title={LanguageTranslation("saved_actions", language[0])}
          description={LanguageTranslation(
            "SAVED_ACTIONS_SUBTITLE",
            language[0]
          )}
          onPress={onPressSavedAction}
        />
        <CustomYouButton
          containerStyle={{
            marginTop: 20,
            backgroundColor: Colors.secondrySkyGround,
          }}
          source={require("../../../assets/images/Bookmark.png")}
          title={LanguageTranslation("ACTIONS_YOU_HAVE_TAKEN", language[0])}
          description={LanguageTranslation(
            "ACTIONS_YOU_HAVE_TAKEN_SUBTITLE",
            language[0]
          )}
          onPress={onPressAction}
        />
      </ScrollView>
    </View>
  );
};
export default VersionTwoCard;
