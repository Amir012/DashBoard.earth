import {
  Text,
  View,
  ImageBackground,
  StatusBar,
  TouchableOpacity,
  FlatList,
} from "react-native";
import React, { useEffect, useState } from "react";
import Colors from "constants/Colors";
import BackWhite from "../../assets/svg/BackWhite.svg";
import Typography from "constants/Typography";
import { Avatar } from "react-native-paper";
import { styles } from "./styles";
import Button from "components/Button";
import { default as ProgressImage } from "react-native-image-progress";
import { ActivityIndicator } from "react-native-paper";
import TrackPatners from "../../components/TrackPatners";
import WhoCompleted from "components/WhoCompleted";
import { LanguageTranslation } from "utils/LanguageData";
import { LanguageData, LoggedInUserId, UserSavedLocationWithBound } from "services/state";
import { useRecoilValue } from "recoil";
import { useQuery } from "@apollo/client";
import { GET_GROUPS } from "modules/Program";
interface Props {
  navigation: any;
  route: any;
  programList: any;
}

const IndividualPartner: React.FC<Props> = ({ navigation, route }) => {
  const language = useRecoilValue(LanguageData);
    const userSavedLocationWithBound = useRecoilValue<any>(UserSavedLocationWithBound);
  const trackList = route?.params?.data;
  const HeaderList = () => {
    return (
      <View style={styles.headercontainer}>
        <ImageBackground
          resizeMode={"stretch"}
          style={styles.BackgroundImage}
          source={require("../../assets/images/Backgroudn_holding_shape.png")}
        >
          <View style={{ paddingHorizontal: 26 }}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => navigation.goBack()}
            >
              <BackWhite color={Colors.touchResponsiveItems} />
            </TouchableOpacity>
            <Text numberOfLines={2} style={styles.headerTitle}>
              {trackList?.name}
            </Text>
          </View>
        </ImageBackground>
        <View style={styles.avtarImage}>
          <Avatar.Image
            size={70}
            source={{ uri: trackList?.organization?.profilePicture?.url }}
          />
        </View>
        <View style={styles.individualDescription}>
          <Text style={styles.individualTextTitle}>
            {trackList?.description}
          </Text>
        </View>
      </View>
    );
  };

  const ListEmpty = () => {
    return (
      <View style={styles.emptylist_Container}>
        <Text style={styles.emptylist_Heading}>
          There are currently no available paths for this organization, based on
          your location settings.
        </Text>
        <TouchableOpacity>
          <Text style={styles.emptylist_Underline}>
            Explore more paths available in your location for other
            organizations
          </Text>
        </TouchableOpacity>
      </View>
    );
  };

  const getPartnerUser = (item: any, String: string) => {
    let array: any = [];
    if (String === "TrackPatners") {
      if (item?.owner?.profilePicture) {
        array.push({ ...item?.owner, id: item?.ownerId });
        item?.partnerTrue?.nodes?.map((a: any, index: any) => {
          if (index < 3) array.push({ ...a.user, id: a.id });
        });
      } else {
        item?.partnerTrue?.nodes?.map((a: any) =>
          array.push({ ...a.user, id: a.id })
        );
      }
    } else {
      item?.userTracks?.nodes?.map((a: any) =>
        array.push({ ...a.user, id: a.id })
      );
    }
    return array;
  };


  const { data: GroupsData } = useQuery(GET_GROUPS, {
    variables: {
      location: {
        type: "Point",
        coordinates: userSavedLocationWithBound?.userSettings?.nodes[0]
          ?.location?.geojson?.coordinates || [0, 0],
      }
    },
    fetchPolicy: "no-cache",
  });


  return (
    <View style={styles.conntainer}>
      <View style={{ marginTop: 35 }} />
      <FlatList
        data={trackList?.organization?.tracks?.nodes}
        bounces={false}
        ListHeaderComponent={HeaderList}
        ListEmptyComponent={ListEmpty}
        contentContainerStyle={{ paddingBottom: 24 }}
        keyExtractor={(item: { id: string }) => item?.id}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }: any) => (
          <View>
            <TouchableOpacity onPress={() => navigation.navigate("PathPreview",{ param: item, GroupsData })} style={styles.morePathMainContainer}>
              <View style={styles.morePathSubContainer}>
                <ProgressImage
                  renderIndicator={() => (
                    <ActivityIndicator color={Colors.boldGreenGround} />
                  )}
                  style={styles.morePathImage}
                  source={{ uri: item?.photo?.url }}
                  borderTopLeftRadius={15}
                  borderTopRightRadius={15}
                />

                <View style={{ flexDirection: "row" }}>
                  <View style={{ width: "70%" }}>
                    <TrackPatners
                      labelStyle={[
                        {
                          color: Colors.boldBlue,
                          textTransform: "capitalize",
                        },
                        Typography.memberText,
                      ]}
                      completors={getPartnerUser(item, "TrackPatners")}
                      members
                      totalCount={item?.userTracks?.totalCount ?? 0}
                    />
                  </View>
                  <WhoCompleted
                    labelStyle={[
                      {
                        color: Colors.boldBlue,
                        textTransform: "capitalize",
                      },
                      Typography.memberText,
                    ]}
                    completors={getPartnerUser(item, "WhoCompleted")}
                    members
                    totalCount={item?.userTracks?.totalCount ?? 0}
                  />
                </View>

                <Text numberOfLines={2} style={styles.morePathTitle}>
                  {item?.name}
                </Text>
                <Text style={styles.morePathDescription} numberOfLines={3}>
                  {item?.localeStrings?.description}
                </Text>
              </View>
              <Button
                onPress={() => navigation.navigate("PathPreview",{ param: item, GroupsData })}
                style={styles.morePathBtn}
                label={LanguageTranslation("Learn_more", language)}
              />
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
};

export default IndividualPartner;
