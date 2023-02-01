import {
  FlatList,
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  TouchableOpacity,
} from "react-native";
import React, { useState } from "react";
import { styles } from "./styles";
import { Avatar } from "react-native-paper";
import { LanguageTranslation } from "utils/LanguageData";
import { LanguageData,} from "services/state";
import { useRecoilValue } from "recoil";

interface Props {
  navigation: any;
  route: any;
}

const LocalPartners: React.FC<Props> = ({ navigation, route }) => {
  const language = useRecoilValue(LanguageData);

  const [data, setData] = useState([
    {
      id: "1",
      title: "City Plants",
      Detail: "This is a description of City Plants. Explore their paths.",
      logo: require("../../assets/images/CityPlantslogo.png"),
    },

    {
      id: "2",
      title: "LA Waterkeeper",
      Detail:
        "This is a description of LA Waterkeeper. Explore their paths. Longer description",
      logo: require("../../assets/images/Group12.png"),
    },
    {
      id: "3",
      title: "City Plants",
      Detail: "This is a description of City Plants. Explore their paths.",
      logo: require("../../assets/images/CityPlantslogo.png"),
    },
    {
      id: "4",
      title: "LA Waterkeeper",
      Detail:
        "This is a description of LA Waterkeeper. Explore their paths. Longer description",
      logo: require("../../assets/images/Group12.png"),
    },
    {
      id: "5",
      title: "LA Waterkeeper",
      Detail:
        "This is a description of LA Waterkeeper. Explore their paths. Longer description",
      logo: require("../../assets/images/Group12.png"),
    },
  ]);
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
    <SafeAreaView style={styles.conntainer}>
      <View style={styles.flatlistoutercontainer}>
        <FlatList
          data={data}
          numColumns={1}
          ListHeaderComponent={HeaderList}
          ListFooterComponent={<View style={{ height: 70 }} />}
          showsVerticalScrollIndicator={false}
          style={{ paddingVertical: 61 }}
          renderItem={({ item, index }) => (
            <TouchableOpacity
              onPress={() => navigation.navigate("IndividualPartner")}
            >
              <View style={styles.flatInercontainer}>
                <Avatar.Image size={45} source={item.logo} />
                <View style={styles.descriptionText}>
                  <Text style={styles.flatitemTitle}> {item.title} </Text>
                  <Text style={styles.flat_detail_text}>{item.Detail}</Text>
                </View>
              </View>
            </TouchableOpacity>
          )}
          keyExtractor={(item) => item.id}
        />
      </View>
    </SafeAreaView>
  );
};

export default LocalPartners;
