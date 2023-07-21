import { FlatList, StyleSheet, Text, View, Image } from "react-native";
import React, { useEffect, useState } from "react";
import { userIntrestStyle } from "./styles";
import { TouchableOpacity } from "react-native";
import Colors from "constants/Colors";
import { Ionicons } from "@expo/vector-icons";
import { useRecoilValue, useSetRecoilState } from "recoil";
import {
  LanguageData,
  LoggedInUserId,
  afterAuthDataState,
} from "services/state";
import { LanguageTranslation } from "utils/LanguageData";
import Typography from "constants/Typography";
import Button from "components/Button";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ACCESS_TOKEN } from "services/storage";
import { useMutation } from "@apollo/client";
import { LOGIN } from "modules/Auth";
import { analytics } from "services/analytics";
import { useSegment } from "hooks/useSegment";
import global from "services/global";

const UserInterests = ({ navigation }) => {
  const language = useRecoilValue(LanguageData);
  const setUserId = useSetRecoilState(LoggedInUserId);

  const [login, { data: loginResponseSimple }] = useMutation(LOGIN);
  const setAuthData = useSetRecoilState(afterAuthDataState);

  const { Segment } = useSegment();

  const [selectedItems, setSelectedItems] = useState([]);

  const handleSignin = (item: any) => {
    setAuthData(null);
    global.afterAuth = false;
    login({
      variables: {
        email: "Joris+1001@dashboard.earth",
        password: "rfhbHFRV@8GEz5",
      },
    })
      .then(async (result) => {
        const accessToken = result?.data?.login?.apiToken?.accessToken;
        const userId = result?.data?.login?.apiToken?.userId;
        analytics.track("get_started_clicked");
        Segment?.cio?.trackAnonymous({
          name: "get_started_clicked",
        });
        Segment?.cio?.track(userId, {
          name: "user_neighborhood",
          data: {
            neighborhood: item?.neighborhood,
          },
        });
        analytics.track("user_neighborhood", {
          neighborhood: item?.neighborhood,
        });
        Segment?.cio?.identify(userId, {
          email: "Joris+1001@dashboard.earth",
          neighborhood: item?.neighborhood,
        });
        analytics.getPeople().set({
          neighborhood: item?.neighborhood,
        });
        if (accessToken && userId) {
          setUserId(userId);
          await AsyncStorage.setItem(ACCESS_TOKEN, accessToken);
          await AsyncStorage.setItem("USER_ID", userId);
          await AsyncStorage.setItem("USER_INFO", "defaultUser");
        }
        navigation.reset({
          index: 0,
          routes: [{ name: "Loading" }],
        });
      })
      .catch((error) => {
        console.error(error);
      });
  };

  const handlePress = (itemId: any) => {
    if (selectedItems.includes(itemId)) {
      setSelectedItems(selectedItems.filter((id) => id !== itemId));
    } else {
      setSelectedItems([...selectedItems, itemId]);
    }
  };

  const data = [
    {
      id: "1",
      name: LanguageTranslation("CLIMATE_SELECTORS_1", language),
      image: require("../../assets/images/trees.png"),
    },
    {
      id: "2",
      name: LanguageTranslation("CLIMATE_SELECTORS_6", language),
      image: require("../../assets/images/Compost.png"),
    },
    {
      id: "3",
      name: LanguageTranslation("CLIMATE_SELECTORS_2", language),
      image: require("../../assets/images/energy.png"),
    },
    {
      id: "4",
      name: LanguageTranslation("CLIMATE_SELECTORS_7", language),
      image: require("../../assets/images/water.png"),
    },
    {
      id: "5",
      name: LanguageTranslation("CLIMATE_SELECTORS_3", language),
      image: require("../../assets/images/prep.png"),
    },
    {
      id: "6",
      name: LanguageTranslation("CLIMATE_SELECTORS_7", language),
      image: require("../../assets/images/freeStuff.png"),
    },
    {
      id: "7",
      name: LanguageTranslation("CLIMATE_SELECTORS_4", language),
      image: require("../../assets/images/habits.png"),
    },

    {
      id: "8",
      name: LanguageTranslation("CLIMATE_SELECTORS_8", language),
      image: require("../../assets/images/surprise.png"),
    },
  ];

  const listHeader = () => {
    return (
      <>
        <View style={userIntrestStyle.headerContainer}>
          <TouchableOpacity
            style={userIntrestStyle.backButtonContainer}
            onPress={() => navigation.goBack()}
          >
            <Ionicons
              name="chevron-back-sharp"
              size={30}
              color={Colors.black}
              style={userIntrestStyle.backButtonlogo}
            />
          </TouchableOpacity>

          <TouchableOpacity onPress={handleSignin}>
            <Text style={userIntrestStyle.skipTextContainer}>
              {LanguageTranslation("CLIMATE_SELECTORS_SKIP", language)}
            </Text>
          </TouchableOpacity>
        </View>
        <View style={userIntrestStyle.headingContainer}>
          <Text style={userIntrestStyle.titleText}>
            {LanguageTranslation("CLIMATE_SELECTORS_HEADER", language)}
          </Text>
          <Text style={userIntrestStyle.subHeading}>
            {LanguageTranslation("CLIMATE_SELECTORS_SUBHEADER", language)}
          </Text>
        </View>
      </>
    );
  };

  return (
    <View style={userIntrestStyle.container}>
      <FlatList
        data={data}
        ListHeaderComponent={listHeader}
        ListFooterComponent={
          <Button
            onPress={handleSignin}
            style={userIntrestStyle.buttonContainer}
            label="Next"
          />
        }
        style={{ flexGrow: 1, marginTop: 30, alignSelf: "center" }}
        keyExtractor={(item: { id: string }) => item.id}
        showsVerticalScrollIndicator={false}
        numColumns={2}
        renderItem={({ item }: any) => (
          <>
            <TouchableOpacity
              onPress={() => handlePress(item.id)}
              style={[
                {
                  backgroundColor: selectedItems.includes(item.id)
                    ? Colors.waterGreen
                    : "#f9f6ea",
                },
                userIntrestStyle.listContainer,
              ]}
            >
              <Image
                source={item.image}
                style={userIntrestStyle.userIntrestImage}
              />
              <Text style={userIntrestStyle.userIntrestText}>{item?.name}</Text>
            </TouchableOpacity>
          </>
        )}
      />
    </View>
  );
};

export default UserInterests;

const styles = StyleSheet.create({});
