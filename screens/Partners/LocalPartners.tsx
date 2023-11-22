import {
  FlatList,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
} from "react-native";
import React, { useEffect, useRef, useState } from "react";
import { styles } from "./styles";
import Button from "components/Button";
import { default as ProgressImage } from "react-native-image-progress";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue, useSetRecoilState } from "recoil";
import { GET_LOCAL_PARTNERS_DATA } from "modules/Program";
import { useQuery } from "@apollo/client";
import { ActivityIndicator } from "react-native-paper";
import Modal from "react-native-modal";

import {
  afterAuthDataState,
  hasBranchDeepLink,
  LanguageData,
  LoggedInUserId,
  MemberShipSource,
  organizationJoin,
  PartnerData,
  UserSavedLocationWithBound,
} from "services/state";
import Colors from "constants/Colors";
import TitleText from "components/TitleText";
interface Props {
  navigation: any;
  route: any;
}
import global from "services/global";
import { useFocusEffect, useScrollToTop } from "@react-navigation/native";
import CompostHeader from "components/CompostHeader";
import MenuIconHeader from "components/MenuIconHeader";
import SproutsHeader from "components/SproutsHeader";

const LocalPartners: React.FC<Props> = ({ navigation, route }) => {
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const [partnerList, setPartnerList] = useState([]);
  const [partnerListLoading, setPartnerListLoading] = useState(true);
  const [partnerExist, setPartnerExist] = useState(false);
  const setPartnerData = useSetRecoilState(PartnerData);
  const partnerDatavalue = useRecoilValue(PartnerData);

  const SetBranchDeepLink = useSetRecoilState(hasBranchDeepLink);
  const userSavedLocationWithBound = useRecoilValue<any>(
    UserSavedLocationWithBound
  );
  const ParamsList = route?.params?.ParamsList;
  const IsOrganizationJoin = useRecoilValue(organizationJoin);
  const setMemberShipSource = useSetRecoilState(MemberShipSource);
  const authData = useRecoilValue(afterAuthDataState);
  const { data: localPartnerData } = useQuery(GET_LOCAL_PARTNERS_DATA, {
    variables: {
      userId: loggedInUserId,
      location: {
        type: "Point",
        coordinates: userSavedLocationWithBound?.userSettings?.nodes[0]
          ?.location?.geojson?.coordinates || [0, 0],
      },
    },
    fetchPolicy: "no-cache",
  });
  useFocusEffect(
    React.useCallback(() => {
      if (authData && authData?.orgId && partnerList) {
        partnerList?.map((item: any) => {
          if (
            item?.id === authData?.orgId ||
            item?.organization?.id === authData?.orgId
          ) {
            HandleNext(item);
          }
        });
      }
    }, [partnerList, authData])
  );
  const HandleNext = (item: any) => {
    global.navigation_tap = "LocalPartners";
    setMemberShipSource("partner_path");
    setPartnerData(item);
    navigation.navigate("IndividualPartner", { orgId: item?.id });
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

  useEffect(() => {
    if (localPartnerData) {
      let sortedNames = localPartnerData?.organizationProfiles?.nodes.sort(
        function (a: any, b: any) {
          let nameA = a?.name.toLowerCase(),
            nameB = b?.name.toLowerCase();
          if (nameA < nameB) {
            return -1;
          }
          if (nameA > nameB) {
            return 1;
          }
          return 0;
        }
      );
      let tracks: any = [];
      sortedNames?.map((item: any) => {
        if (item?.organization?.tracks?.totalCount > 0) {
          tracks.push(item);
        }
      });
      setPartnerList(tracks);
      setPartnerListLoading(false);
    }
  }, [localPartnerData]);

  useEffect(() => {
    if (!IsOrganizationJoin && partnerList?.length > 0 && ParamsList) {
      if (ParamsList && ParamsList?.orgHomePage) {
        let exist: any = partnerList?.find(
          (item: any) => item?.organization?.id === ParamsList?.orgHomePage
        );
        if (exist) {
          setTimeout(() => {
            setPartnerData(exist);
            navigation.navigate("IndividualPartner", {
              orgId: exist.id,
              deepLink: ParamsList,
            });
          }, 1000);
        } else {
          SetBranchDeepLink(true);
          setPartnerExist(true);
        }
      }
    }
  }, [partnerList, ParamsList]);

  const getOrgName = (orgName: any) => {
    const array = orgName?.split(" ");
    let combinedText = array[0]?.charAt(0)?.toUpperCase();
    if (array[1]) {
      combinedText = combinedText + array[1]?.charAt(0)?.toUpperCase();
    }
    return combinedText;
  };

  const scrollRef = useRef();
  useScrollToTop(scrollRef);

  useFocusEffect(
    React.useCallback(() => {
      scrollRef.current?.scrollTo({
        y: 0,
        animated: true,
      });
    }, [])
  );

  return (
    <SafeAreaView style={styles.conntainer}>
      {partnerListLoading ? (
        <ActivityIndicator
          style={[{ height: "100%", alignSelf: "center" }]}
          color={Colors.black}
          size="small"
        />
      ) : (
        <View style={{ flex: 1 }}>
          <CompostHeader 
            leftAction={<MenuIconHeader onPress={() => {}} />}
            rightAction={
              <SproutsHeader onPress={() => {}} onPressStreak={() => {}} />
            }
          />
          <ScrollView style={styles.flatlistoutercontainer} ref={scrollRef}>
            <FlatList
              data={partnerList}
              ListHeaderComponent={HeaderList}
              ListFooterComponent={<View style={{ height: 70 }} />}
              showsVerticalScrollIndicator={false}
              keyExtractor={(item: any) => item?.id}
              style={{ paddingVertical: 41 }}
              renderItem={({ item }: any) => (
                <TouchableOpacity
                  style={styles.flatInercontainer}
                  onPress={() => HandleNext(item)}
                >
                  {item?.organization?.profilePicture?.url ? (
                    <ProgressImage
                      renderIndicator={() => (
                        <ActivityIndicator color={Colors.black} size="small" />
                      )}
                      borderRadius={100}
                      style={styles.animatedImage}
                      source={{ uri: item?.organization?.profilePicture?.url }}
                    />
                  ) : (
                    <View style={styles.titleView}>
                      <TitleText style={styles.nameTitle}>
                        {getOrgName(item?.name)}
                      </TitleText>
                    </View>
                  )}

                  <View style={styles.descriptionText}>
                    <Text style={styles.flatitemTitle}>
                      {item?.localeStrings?.name}
                    </Text>
                    <Text numberOfLines={4} style={styles.flat_detail_text}>
                      {item?.localeStrings?.description}
                    </Text>
                  </View>
                </TouchableOpacity>
              )}
            />
          </ScrollView>
        </View>
      )}
      <Modal isVisible={partnerExist}>
        <View style={styles.modalContainer}>
          <Text style={styles.modalTitle}>
            {LanguageTranslation("LOCAL_PARTNER_NOT_AVAILABLE", language)}
          </Text>
          <Button
            label={"OK"}
            style={styles.modalBtn}
            onPress={() => setPartnerExist(false)}
          />
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default LocalPartners;
