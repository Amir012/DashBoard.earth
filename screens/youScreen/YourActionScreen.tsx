import React, { useEffect, useMemo, useState } from "react";
import { View, Text, FlatList } from "react-native";
import { styles } from "./styles";
import CustomBackButton from "./components/CustomBackButton";
import { useRecoilState, useRecoilValue, useSetRecoilState } from "recoil";
import { FromYouTab, LanguageData, LoggedInUserId } from "services/state";
import { LanguageTranslation } from "utils/LanguageData";
import YourActionCard from "./components/YourActionCard";
import Colors from "constants/Colors";
import { useLazyQuery, useQuery } from "@apollo/client";
import { COMPLETED_USER_ACTION } from "modules/Auth";
import { ActivityIndicator } from "react-native-paper";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { storageService } from "services/storage";
import { GET_COMPOST_TRACK_LIST } from "modules/Actions";

interface Props {
  navigation: any;
}

const YourActionScreen: React.FC<Props> = ({ navigation }) => {
  const language = useRecoilState(LanguageData);
  const setFromYouTab = useSetRecoilState(FromYouTab);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const [loading, setLoading] = useState(true);

  const { data: compostTrack } = useQuery(GET_COMPOST_TRACK_LIST, {
    variables: {
      userId: loggedInUserId,
      datatag: "compost-mvp",
    },
    fetchPolicy: "network-only",
  });

  const [getCompletedUserAction, { data }] = useLazyQuery(COMPLETED_USER_ACTION, {
    fetchPolicy: "network-only",
  });
  useEffect(()=>{
    if(compostTrack){
      CompleteAction()
    }
  },[compostTrack])

  const CompleteAction=async()=>{
      getCompletedUserAction({
        variables: {
          first: 200,
          userId: loggedInUserId,
          trackId: {"equalTo": compostTrack?.tracks?.nodes[0]?.id}
        },
      });
  }
  useEffect(()=>{
    if(data){
      setLoading(false)
    }
  },[data])
  const items = useMemo(() => {
    if (!data) return null;
    return data?.user?.userActions?.nodes;
  }, [data]);

  const handleSettingNavigation = () => {
    navigation.navigate("UserSettingScreen");
  };

  const handleItemPress = (
    actionId: string,
    objectId: string,
    trackId: string
  ) => {
    setFromYouTab(true);
    navigation.navigate("TreeActionScreen", {
      objectId,
      trackId,
      Saved: true,
      learnMore: true,
      id: actionId,
    });
  };

  return (
    <View style={styles.yourActionMain}>
      <View style={[styles.yourActionScrollOne, { paddingTop: 40 }]}>
        <CustomBackButton
          onPress={() => navigation.goBack()}
          onPressSetting={handleSettingNavigation}
        />
        <Text style={styles.youScreenTitle}>
          {LanguageTranslation("YOUR_ACTIONS", language[0])}
        </Text>
        {loading ? (
          <ActivityIndicator
            size="small"
            color={Colors.black}
            style={{ marginTop: 28 }}
          />
        ) : (
          <FlatList
            contentContainerStyle={{ marginBottom: 40, marginTop: 28 }}
            data={items}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            bounces={false}
            ItemSeparatorComponent={() => (
              <View
                style={{
                  borderBottomWidth: 1,
                  marginHorizontal: 26,
                  borderBottomColor: Colors.primaryGround900,
                  marginTop: 20,
                }}
              />
            )}
            ListEmptyComponent={() => (
              <Text style={styles.youScreenDes}>
                {"When you take program actions in the app, they appear here."}
              </Text>
            )}
            renderItem={({ item }: any) => (
              <YourActionCard data={item} onPress={handleItemPress} />
            )}
          />
        )}
      </View>
    </View>
  );
};
export default YourActionScreen;
