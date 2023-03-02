import React, { useEffect } from "react";
import { View, Text, FlatList, TouchableOpacity } from "react-native";
import { styles } from "./styles";
import { default as ProgressImage } from "react-native-image-progress";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  GET_LANGUAGE_VARIABLES,
  GET_OBJECT_TYPES,
  GET_TRACK_TYPES,
  USER_LOCATION_TYPE,
} from "modules/Actions";
import { useLazyQuery, useQuery } from "@apollo/client";
import { GET_ALL_ACTIONS, GET_USER_LOCATION } from "modules/Program";
import { useRecoilValue, useSetRecoilState } from "recoil";
import {
  LanguageData,
  LocationTypeData,
  LoggedInUserId,
  ObjectTypeData,
  TrackTypeData,
  UserSavedBounds,
  UserSavedLocation,
  MemberShipSource,
} from "services/state";
import { ActivityIndicator } from "react-native-paper";
import Colors from "constants/Colors";
interface Props {
  navigation: any;
  tracksList: any;
  allActionLoading: any;
  // onPress:any
}
const TreeListComponent: React.FC<Props> = ({
  navigation,
  tracksList,
  allActionLoading,
}) => {
  const handleNavigation = (item: any) => {
    navigation.navigate("ActionScreen", { id: item?.id });
  };

  const isempty = () => {
    return (
      <View style={styles.emptyListView}>
        <Text
          style={{
            width: 311,
            height: 125,
            borderRadius: 9,
            padding: 11,
            color: Colors.text,
            backgroundColor: Colors.boldBlue,
            paddingTop: 20,
          }}
        >
          It looks like we don’t have any actions that fit your search! Check
          out the paths below, or change your filters to explore other options.{" "}
        </Text>
      </View>
    );
  };

  return (
    <View>
      {allActionLoading ? (
        <ActivityIndicator color={Colors.boldGreenGround} />
      ) : (
        <View style={styles.mainView}>
          <FlatList
            horizontal
            data={tracksList || []}
            ListEmptyComponent={isempty}
            bounces={false}
            contentContainerStyle={{ paddingLeft: 20 }}
            keyExtractor={(item: { id: string }) => item.id}
            showsHorizontalScrollIndicator={false}
            renderItem={({ item }: any) => (
              <TouchableOpacity
                onPress={() => handleNavigation(item)}
                style={styles.morePathMainContainer}
              >
                <View>
                  <ProgressImage
                    renderIndicator={() => (
                      <ActivityIndicator color={Colors.boldGreenGround} />
                    )}
                    style={styles.morePathImage}
                    source={{ uri: item?.photo?.url }}
                    borderRadius={9}
                  />
                  <Text style={styles.morePathTitle}>
                    {item?.localeStrings?.name}{" "}
                  </Text>
                  <Text style={styles.morePathDescription} numberOfLines={4}>
                    {item?.localeStrings?.description}{" "}
                  </Text>
                </View>
              </TouchableOpacity>
            )}
          />
        </View>
      )}
    </View>
  );
};
export default TreeListComponent;
