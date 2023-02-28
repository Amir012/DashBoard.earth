
import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity } from "react-native";
import { styles } from "./styles";
import Union from "assets/svg/Union.svg";
import Modal from "react-native-modal";
import Button from "components/Button";
import { default as ProgressImage } from "react-native-image-progress";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  GET_LANGUAGE_VARIABLES,
  GET_OBJECT_TYPES,
  GET_TRACK_TYPES,
  USER_LOCATION_TYPE,
} from "modules/Actions";
import { useLazyQuery, useQuery } from "@apollo/client";
import {
  AVAI,
  GET_GROUPS,
  GET_PROGRAM_TRACKS,
  GET_SINGLE_ACTION_NAME,
  GET_SINGLE_TRACK_NAME,
  GET_USER_LOCATION,
  IS_CURRENT_USER_MEMBER_OF_ANY_GROUP,
} from "modules/Program";
import { useRecoilValue, useSetRecoilState } from "recoil";
import {
  BranchParamsList,
  hasBranchDeepLink,
  LanguageData,
  LocaleLedaerData,
  LocationTypeData,
  LoggedInUserId,
  ObjectTypeData,
  TrackTypeData,
  UserSavedBounds,
  UserSavedLocation,
  ProgramJoin,
  MemberShipSource,
} from "services/state";
import { useSegment } from "hooks/useSegment";
import { analytics } from "services/analytics";
import { ActivityIndicator } from "react-native-paper";
import Colors from "constants/Colors";
import { LanguageTranslation } from "utils/LanguageData";
import WhoCompleted from "components/WhoCompleted";
import TrackPatners from "components/TrackPatners";
import Typography from "constants/Typography";
import { background, color } from "native-base/lib/typescript/theme/styled-system";
import { Image, ScrollView } from "native-base";
import { max } from "moment";
import TreeListComponent from "./TreeListComponent";
import ActionFirstScreen from "screens/Action/ActionFirstScreen";
import wait from "utils/wait";
interface Props {
  navigation: any;
  id: any;
}
const TagsComponent: React.FC<Props> = ({ navigation, id }) => {

  const [selectedCategory, setSelectedCategory] = useState(0);
  const { data, error, loading } = useQuery(
    AVAI,
    {

      fetchPolicy: "cache-and-network",
    }
  );

  const handleCategory = (item) => {
    setSelectedCategory(item);
    navigation.navigate('ActionFirstScreen', { idValue: item?.dataTags })
  };
  var numColumns;
  if (data?.viewTrackAndTrackActionDatatags?.nodes == null) {
    wait
  }
  else {
    numColumns = Math.ceil((data?.viewTrackAndTrackActionDatatags?.nodes).length / 2);
  }
  return (
    <View style={{ flexDirection: 'row' }}>
      <ScrollView
        horizontal
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingLeft: 21 }}>
        {numColumns== 2 ?
          <FlatList
            key={'_'}
            scrollEnabled={false}
            contentContainerStyle={{
              alignSelf: 'flex-start',
              height: 110,
            }}
            numColumns={numColumns}
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}
            data={data?.viewTrackAndTrackActionDatatags?.nodes}
            renderItem={({ item }: any) => (
              <TouchableOpacity
                onPress={() => { handleCategory(item) }}
              >
                <View style={{ paddingRight: 6, marginBottom: 11 }}>
                  <Text style={
                    id === item?.dataTags
                      ? styles.selectedtags
                      : styles.tags
                  }>{item?.dataTags}</Text>
                </View>

              </TouchableOpacity>)}
          />
          :
          <FlatList
            key={'#'}
          scrollEnabled={false}
          contentContainerStyle={{
            alignSelf: 'flex-start',
            height: 110,
          }}
          numColumns={numColumns}
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
          data={data?.viewTrackAndTrackActionDatatags?.nodes}
          renderItem={({ item }: any) => (
            <TouchableOpacity
            onPress={() => {handleCategory(item)}}
            >
              <View style={{ paddingRight: 6, marginBottom: 11 }}>
                <Text style={
                  id === item?.dataTags
                    ? styles.selectedtags
                     :styles.tags
                }>{item?.dataTags}</Text>
              </View>

            </TouchableOpacity>)}
         />
        }

      </ScrollView>
    </View >

  );
};
export default TagsComponent;

