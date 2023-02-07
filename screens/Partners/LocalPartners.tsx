import {
  FlatList,
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  TouchableOpacity,
} from "react-native";
import React, { useEffect, useState } from "react";
import { styles } from "./styles";
import { ActivityIndicator, Avatar } from "react-native-paper";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue, useSetRecoilState } from "recoil";
import { GET_GROUPS, GET_LOCAL_PARTNERS_DATA } from "modules/Program";
import { useQuery } from "@apollo/client";
import { default as ProgressImage } from "react-native-image-progress";
import {
  LanguageData,
  LoggedInUserId,
  UserSavedLocationWithBound,
} from "services/state";
interface Props {
  navigation: any;
  route: any;
}

const LocalPartners: React.FC<Props> = ({ navigation, route }) => {
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const userSavedLocationWithBound = useRecoilValue<any>(UserSavedLocationWithBound);

  const { data: localPartnerData } = useQuery(GET_LOCAL_PARTNERS_DATA, {
    variables: {
      userId: loggedInUserId,
      location: {
        type: "Point",
        coordinates: userSavedLocationWithBound?.userSettings?.nodes[0]
          ?.location?.geojson?.coordinates || [0, 0],
      }
    },
    fetchPolicy: "no-cache",
  });
  
  const HandleNext = (item: any) => {
    navigation.navigate("IndividualPartner", { data:item });
  };

  const HeaderList = () => {
    return (
      <View style={styles.headercontainer}>
        <Text style={styles.header_title}>
          {LanguageTranslation("LOCAL_PARTNER_PAGE_TITLE", language)}
        </Text>
        <Text style={styles.header_detail}>
          {LanguageTranslation("LOCAL_PARTNER_PAGE_SUB_TITLE", language)}
        </Text>
      </View>
    );
  };

  return (
    <View style={styles.conntainer}>
      <View style={styles.flatlistoutercontainer}>
        <FlatList
          data={localPartnerData?.organizationProfiles?.nodes}
          ListHeaderComponent={HeaderList}
          ListEmptyComponent={<View style={{backgroundColor:'red'}} />}
          ListFooterComponent={<View style={{ height: 70 }} />}
          showsVerticalScrollIndicator={false}
          keyExtractor={(item) => item?.id}
          style={{paddingVertical: 61}}
          renderItem={({ item }) => (
            <View>
              <TouchableOpacity style={styles.flatInercontainer} onPress={() => HandleNext(item)}>
                <Text>{item?.index}</Text>
              
                  <Avatar.Image
                    size={45}
                    source={{ uri: item?.organization?.profilePicture?.url }}
                  />
                  <View style={styles.descriptionText}>
                    <Text style={styles.flatitemTitle}>{item?.name}</Text>
                    <Text style={styles.flat_detail_text}>
                      {item?.description}
                    </Text>
                  </View>
             
              </TouchableOpacity>
            </View>
          )}
        />
      </View>
    </View>
  );
};

export default LocalPartners;
