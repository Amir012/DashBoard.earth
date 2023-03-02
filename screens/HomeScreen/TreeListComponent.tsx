import React from "react";
import { View, Text, FlatList, TouchableOpacity } from "react-native";
import { styles } from "./styles";
import { default as ProgressImage } from "react-native-image-progress";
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
    navigation.navigate("ActionScreen", {
      id: item?.action?.id ? item?.action?.id : item?.id,
    });
  };

  const isempty = () => {
    return (
      <View style={styles.emptyListView}>
        <Text style={styles.emptylisttext}>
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
                    source={{
                      uri: item?.action?.photo?.url
                        ? item?.action?.photo?.url
                        : item?.photo?.url,
                    }}
                    borderRadius={9}
                  />
                  <Text style={styles.morePathTitle} numberOfLines={2}>
                    {item?.action?.localeStrings?.name}
                    {item?.localeStrings?.name}
                  </Text>
                  <Text style={styles.morePathDescription} numberOfLines={3}>
                    {item?.action?.localeStrings?.description}
                    {item?.localeStrings?.description}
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
