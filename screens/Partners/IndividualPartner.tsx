import {
  Text,
  View,
  ImageBackground,
  StatusBar,
  TouchableOpacity,
  FlatList,
} from "react-native";
import React, { useState } from "react";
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
import { LanguageData, LoggedInUserId } from "services/state";
import { useRecoilValue } from "recoil";
interface Props {
  navigation: any;
  route: any;
  programList: any;
}
const IndividualPartner: React.FC<Props> = ({ navigation, programList }) => {
  const [temp_State, settemp_State] = useState(true); //this is temporary state remove while integration
  const language = useRecoilValue(LanguageData);

  const data = [{ id: "1" }, { id: "2" }, { id: "3" }, { id: "4" }];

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
              <BackWhite width={18} color={Colors.touchResponsiveItems} />
            </TouchableOpacity>

            <Text style={styles.headerTitle}>Surfrider Foundation</Text>
          </View>
        </ImageBackground>
        <View style={styles.avtarImage}>
          <Avatar.Image
            size={70}
            source={require("../../assets/images/Group12.png")}
          />
        </View>
        <View style={styles.individualDescription}>
          <Text style={styles.individualTextTitle}>
            This is a description of Surfrider. Explore their paths below.
            Really long description that extends to several lines here.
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

  return (
    <View style={styles.conntainer}>
      <StatusBar backgroundColor={Colors.boldBlue} />
      <FlatList
        data={data}
        bounces={false}
        ListHeaderComponent={HeaderList}
        ListEmptyComponent={ListEmpty}
        contentContainerStyle={{ paddingBottom: 24 }}
        keyExtractor={(item: { id: string }) => item?.id}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }: any) => (
          <View>
            <TouchableOpacity style={styles.morePathMainContainer}>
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
                    {/* <TrackPatners
                    labelStyle={[
                      {
                        color: Colors.boldBlue,
                        textTransform: "capitalize",
                      },
                      Typography.memberText,
                    ]}
                    completors={"TrackPatners"}
                    members
                    totalCount={12}
                  /> */}

                    <View style={styles.indicatorView}>
                      <ProgressImage
                        renderIndicator={() => (
                          <ActivityIndicator color={Colors.warmNaturalType} />
                        )}
                        borderRadius={100}
                        style={styles.animatedImage}
                        source={{ uri: item?.owner?.profilePicture?.url }}
                      />
                    </View>
                  </View>
                  {/* <WhoCompleted
                  labelStyle={[
                    {
                      color: Colors.boldBlue,
                      textTransform: "capitalize",
                    },
                    Typography.memberText,
                  ]}
                    completors={"WhoCompleted"}
                  members
                  totalCount={12}
                /> */}
                </View>

                <Text style={styles.morePathTitle}>Shady Blocks</Text>
                <Text style={styles.morePathDescription} numberOfLines={3}>
                  Plant trees and to reduce temperature in your local
                  environment.
                </Text>
              </View>
              <Button
                //onPress={() => handleNavigation(item)}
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
