import React, { useCallback, useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import BackBold from "assets/svg/BackBold.svg";
import { styles } from "./styles";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue, useResetRecoilState, useSetRecoilState } from "recoil";
import {
  compostTrackData,
  compostTrackExist,
  LanguageData,
  LoggedInUserId,
} from "services/state";
import Button from "components/Button";
import { useApolloClient, useMutation } from "@apollo/client";
import { DELETE_USER } from "modules/Auth";
import { ACCESS_TOKEN, storageService } from "services/storage";
import { useSegment } from "hooks/useSegment";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { analytics } from "services/analytics";
import { IS_LOGGED_IN } from "modules/Auth";
import LoadingButton from "components/LoadinButton";

interface Props {
  navigation: any;
}

const DeleteQueryScreen: React.FC<Props> = ({ navigation }) => {
  const resetList = useResetRecoilState(LoggedInUserId);
  const language = useRecoilValue(LanguageData);
  const userId = useRecoilValue(LoggedInUserId);
  const client = useApolloClient();
  const [deleteUser] = useMutation(DELETE_USER);
  const { Segment } = useSegment();
  const setCompostTrack = useSetRecoilState(compostTrackExist);
  const setCompostTrackData: any = useSetRecoilState(compostTrackData);
  const [loading, setLoading] = useState(false);

  const handleLogout = useCallback(async () => {
    setCompostTrackData(null);
    setCompostTrack(false);

    await AsyncStorage.removeItem("pagination");
    await AsyncStorage.removeItem("ADDRESS");
    AsyncStorage.removeItem("currentDateForTransit");
    AsyncStorage.removeItem("currentDateForCompost");
    AsyncStorage.removeItem("currentDate");
    await AsyncStorage.removeItem(ACCESS_TOKEN).then(() => {
      client.writeQuery({
        query: IS_LOGGED_IN,
        data: {
          isLoggedIn: false,
        },
      });
      client.resetStore();
      resetList();
      analytics.reset();
    });
  }, []);

  const handleBack = () => {
    navigation.goBack();
  };

  const handleSubmit = () => {
    setLoading(true);
    analytics.track("account_deleted");

    if (userId != null) {
      Segment?.cio?.track(userId, {
        name: "account_deleted",
      });
    }

    deleteUser({
      variables: { userId },
    })
      .then(async () => {
        setLoading(false);
        await handleLogout();
        storageService.removeUserId();
        navigation.navigate("DeleteConfirmationScreen");
      })
      .catch(() => {
        setLoading(false);
      });
  };

  return (
    <View style={styles.main}>
      <TouchableOpacity style={styles.backBtn} onPress={handleBack}>
        <BackBold width={18} />
      </TouchableOpacity>
      <Text style={styles.queryTitle}>
        {LanguageTranslation("DELETE_ACCOUNT_CONFIRMATION_TITLE", language)}
      </Text>
      <Text style={styles.queryDes}>
        {LanguageTranslation("DELETE_ACCOUNT_CONFIRMATION_SUBTITLE", language)}
      </Text>
      {loading ? (
        <LoadingButton containerStyle={styles.loadingBtn} />
      ) : (
        <Button
          style={styles.btn}
          onPress={handleSubmit}
          label={LanguageTranslation(
            "DELETE_ACCOUNT_CONFIRMATION_BUTTON",
            language
          )}
          labelStyle={styles.button_text}
        />
      )}
    </View>
  );
};
export default DeleteQueryScreen;
