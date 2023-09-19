import React, { useEffect, useState } from "react";
import { View, Text, ScrollView, Image, TouchableOpacity } from "react-native";
import { styles } from "./styles";
import { useRecoilValue } from "recoil";
import { LanguageTranslation } from "utils/LanguageData";
import { LanguageData } from "services/state";
import CompostHeader from "components/CompostHeader";
import Colors from "constants/Colors";
import { LinearGradient } from "expo-linear-gradient";
import colors from "native-base/lib/typescript/theme/base/colors";
import CompostWhoComplete from "components/CompostWhoComplete";
import Typography from "constants/Typography";
import ImpactCard from "./Component/ImpactCard";
import CompostImpactModal from "components/CompostImpactModal";
interface Props {
  navigation: any;
  route: any;
}
const CompostHomeScreen: React.FC<Props> = ({ navigation, route }) => {
  const language = useRecoilValue(LanguageData);
  const [selectedItem, setSelectedItem] = useState(null);
  const [meTabModal, setmeTabModal] = useState(false);
  const [ViewAll, setViewAll] = useState(false);
  const items = [
    { id: 1, text: "HOME_INDIVIDUAL_IMPACT" },
    { id: 2, text: "HOME_NEIGHBORHOOD_IMPACT" },
    { id: 3, text: "HOME_LA_IMPACT" },
  ];

  const value = [
    {
      __typename: "User",
      displayName: "Roxanne C",
      profilePicture: {
        url: "https://dbe-launchql.s3.us-west-2.amazonaws.com/m5i1t2hnip-picture-1689820854759",
        mime: "image/jpeg",
        filename: "picture-1689820854759",
      },
      id: "dc4aceb1-1144-4e63-7252-c5d1ec272090",
    },
    {
      __typename: "User",
      displayName: "Joris G",
      profilePicture: {
        url: "https://dbe-launchql.s3.us-west-2.amazonaws.com/aqe1xsio5i-screenshot-2023-06-26-at-13.43.01.png",
        mime: "image/png",
        filename: "Screenshot 2023-06-26 at 13.43.01.png",
      },
      id: "dc878de7-281a-4df1-e682-f30fb90baa9f",
    },
  ];
  useEffect(() => {
    if (selectedItem === null) {
      setSelectedItem(1);
    }
  }, []);
  const handleItemClick = (itemId: any) => {
    setSelectedItem(itemId);
  };
  const Close = () => {
    setViewAll(false);
    setmeTabModal(false);
  };
  return (
    <View style={styles.main_container_fork3}>
      <ScrollView
        style={{ marginTop: "7%", flexGrow: 1, backgroundColor: "white" }}
        showsVerticalScrollIndicator={false}
      >
        <CompostHeader image={require("../../../assets/images/Profile.png")} />
        <View style={styles.HomeContainer}>
          <Text style={styles.featured}>
            {LanguageTranslation("HOME_HEADER", language) ||
              "Action for you in"}
          </Text>
        </View>
        <LinearGradient
          style={styles.gradient}
          locations={[0, 0.7]}
          colors={[Colors.login_gradient, Colors.gradeintColor]}
          start={{ x: 0.5, y: 0.9 }}
          end={{ x: 0.5, y: 0.1 }}
        >
          <TouchableOpacity style={{ flex: 1, justifyContent: "center",width:'100%' }} onPress={()=>{setmeTabModal(true)}}>
            <View
              style={{ justifyContent: "center", alignSelf: "center" }}
            >
              <Image
                style={{ height: 56, width: 56, alignSelf: "center" }}
                source={require("../../../assets/images/PlusCircle.png")}
              />
              <Text style={styles.graident_text}>
                {LanguageTranslation("HOME_BUTTON", language)}
              </Text>
            </View>
          </TouchableOpacity>
        </LinearGradient>
        <View style={styles.weeklyLoggedText}>
          <CompostWhoComplete
            completors={value}
            totalCount={"28"}
            labelStyle={[
              {
                color: Colors.mainlyBlue,
                textTransform: "capitalize",
              },
              Typography.memberText,
            ]}
          />
          <Text style={styles.Text}>
            {LanguageTranslation("HOME_SOCIAL_COUNTER", language)}
          </Text>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.scrollView}
        >
          {items.map((item) => (
            <TouchableOpacity
              key={item.id}
              onPress={() => handleItemClick(item.id)}
              style={[
                styles.item,
                selectedItem === item.id && styles.selectedItem,
              ]}
            >
              <Text style={styles.itemText}>
                {LanguageTranslation(item.text, language)}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        <ImpactCard/>
      </ScrollView>
      <CompostImpactModal
        navigation={navigation}
        hide={() => Close()}
        isVisible={meTabModal}
        viewall={ViewAll}
      />
    </View>
  );
};
export default CompostHomeScreen;
