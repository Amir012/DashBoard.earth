import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  ImageBackground,
  BackHandler,
} from "react-native";
import { TouchableOpacity } from "react-native-gesture-handler";
import { styles } from "../Action/styles";
import Modal from "react-native-modal";
import { useRecoilValue, useSetRecoilState } from "recoil";
import {
  LanguageData,
  LoggedInUserId,
  MemberShipSource,
  ObjectArrayList,
} from "services/state";
import { LanguageTranslation } from "utils/LanguageData";
import TreeListComponent from "./../HomeScreen/TreeListComponent";
import TagsComponent from "./../HomeScreen/TagsComponent";
import MorePathdummy from "./Morepathdummy";
import { useFocusEffect, useScrollToTop } from "@react-navigation/native";
import Button from "components/Button";
import DefaultUserModal from "components/DefaultUserModal";
import AsyncStorage from "@react-native-async-storage/async-storage";
import ProgramDetailActionCard from "screens/ProgramsDetailView/components/ProgramDetailActionCard";
import { LinearGradient } from "expo-linear-gradient";
import Colors from "constants/Colors";
import { analyticsService } from "services/analytics";
import { useActions } from "../../context/ActionsProvider";

interface Props {
  navigation: any;
  route: any;
}
const ActionFirstScreen: React.FC<Props> = ({ navigation, route }) => {
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const setObjectList = useSetRecoilState(ObjectArrayList);
  const setMemberShipSource = useSetRecoilState(MemberShipSource);
  const [learnCompostingState, setLearnCompostingState] = useState(true);
  const [trackExist, setTrackExist] = useState(false);
  const [meTabModal, setmeTabModal] = useState(false);
  const [ViewAll, setViewAll] = useState(false);
  const { updateDataTags, tracksList, actionList, isLoading, dataTagsList } =
    useActions();
  const [anonymousUser, setanonymousUser] = useState<any>();
  const scrollRef: any = useRef();
  useScrollToTop(scrollRef);

  useEffect(() => {
    setLearnCompostingState(
      dataTagsList?.length === 0 ||
        dataTagsList?.includes("explore-Zero Waste") ||
        dataTagsList?.includes("explore-Compost")
    );
  }, [dataTagsList]);

  const updateUserInfo = async () => {
    const userInfo = await AsyncStorage.getItem("USER_INFO");
    setanonymousUser(userInfo);
  };

  useEffect(() => {
    updateUserInfo();
  }, [anonymousUser]);

  useFocusEffect(
    React.useCallback(() => {
      const onBackPress = () => {
        return true;
      };
      BackHandler.addEventListener("hardwareBackPress", onBackPress);
      return () => {
        BackHandler.removeEventListener("hardwareBackPress", onBackPress);
      };
    }, [])
  );

  useFocusEffect(
    React.useCallback(() => {
      scrollRef.current?.scrollTo({
        y: 0,
        animated: true,
      });
      setMemberShipSource("action_tab");
      setObjectList(null);
    }, [])
  );

  useEffect(() => {
    if (route?.params?.idValue) {
      updateDataTags(route?.params?.idValue);
    } else {
      updateDataTags(undefined);
    }
  }, [route]);

  const Close = () => {
    setViewAll(false);
    setmeTabModal(false);
  };

  const isempty = () => {
    return (
      <View style={styles.emptyListView}>
        <Text style={styles.emptylisttext}>
          It looks like we don’t have any paths that fit your search! Change
          your filters to explore other options.
        </Text>
      </View>
    );
  };

  return (
    <View style={styles.morePathMain}>
      <View>
        <ScrollView
          ref={scrollRef}
          style={{ flexGrow: 1 }}
          showsVerticalScrollIndicator={false}
        >
          <View style={{ paddingTop: 10, paddingBottom: 15 }}>
            <TagsComponent
              onPress={updateDataTags}
              dataTagsList={dataTagsList}
              navigation={navigation}
            />
          </View>
          {learnCompostingState === true && (
            <TouchableOpacity
              style={{ marginHorizontal: 16 }}
              onPress={() => {
                analyticsService.track({
                  event: "learn_more_compost",
                  userId: loggedInUserId,
                });
                navigation.navigate("Learn");
              }}
            >
              <ImageBackground
                source={require("../../assets/images/Explore_learn_more.png")}
                style={styles.explore_image}
                style={{ height: 205 }}
                resizeMode="cover"
                borderRadius={10}
              >
                <LinearGradient
                  style={styles.gradient}
                  locations={[0, 0.7]}
                  colors={[
                    Colors.explore_tab_linear_action_color2,
                    Colors.explore_tab_linear_action_color,
                  ]}
                  start={{ x: 0, y: 1 }}
                  end={{ x: 1, y: 0.5 }}
                >
                  <Text style={styles.explore_image_text} numberOfLines={1}>
                    {LanguageTranslation("LEARN_ABOUT_COMPOSTING", language)}
                  </Text>
                </LinearGradient>
              </ImageBackground>
            </TouchableOpacity>
          )}
           <View style={[styles.InerContainerActionFirst,{marginTop: learnCompostingState?24:3}]}>
            <Text style={styles.actions_title}>
              {LanguageTranslation("ACTIONS_ACTIONS", language)}
            </Text>
            <Text style={styles.action_description}>
              {LanguageTranslation("ACTIONS_ACTIONS_DESCRIPTION", language)}
            </Text>
          </View>
          <TreeListComponent
            home={false}
            allActionLoading={isLoading}
            tracksList={actionList}
            navigation={navigation}
            screen={"ActionFirstScreen"}
          />
          <ProgramDetailActionCard
            navigation={navigation}
            data={actionList}
            TreesData={actionList}
          />
          <View style={styles.Sction}>
            <Text style={styles.actions_title}>
              {LanguageTranslation("ACTIONS_PATHS", language)}
            </Text>
            <Text style={styles.action_description}>
              {LanguageTranslation("ACTIONS_PATHS_DESCRIPTION", language)}
            </Text>
          </View>
          <MorePathdummy
            allTracksLoading={isLoading}
            actionList={tracksList}
            navigation={navigation}
            screen={"ActionFirstScreen"}
            empty={isempty}
          />
        </ScrollView>
      </View>
      <DefaultUserModal
        navigation={navigation}
        hide={() => Close()}
        isVisible={meTabModal}
        viewall={ViewAll}
      />
      <Modal isVisible={trackExist}>
        <View style={styles.modalContainer}>
          <Text style={styles.modalTitle}>
            {LanguageTranslation(
              "HOME_ACTION_NOT_AVAILABLE_LOCATION",
              language
            )}
          </Text>
          <Button
            label={LanguageTranslation(
              "HOME_ACTION_NOT_AVAILABLE_LOCATION_BUTTON",
              language
            )}
            style={styles.modalBtn}
            onPress={() => setTrackExist(false)}
          />
        </View>
      </Modal>
    </View>
  );
};
export default ActionFirstScreen;
