import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ScrollView,
  Platform,
} from "react-native";
import { styles } from "./styles";
import { useQuery } from "@apollo/client";
import { DATA_TAGS } from "modules/Program";
interface Props {
  navigation: any;
  dataTagsList: any;
  onPress: any;
}
const TagsComponent: React.FC<Props> = ({
  navigation,
  dataTagsList,
  onPress,
}) => {
  const [selectedCategory, setSelectedCategory] = useState(0);
  const { data, error, loading } = useQuery(DATA_TAGS, {
    fetchPolicy: "cache-and-network",
  });

  const handleCategory = (item: any) => {
    setSelectedCategory(item?.dataTags);
    onPress(item?.dataTags);
  };

  const [numColumns, setNumColumns] = useState(1);

  useEffect(() => {
    if (data?.viewTrackAndTrackActionDatatags?.nodes?.length > 0) {
      setNumColumns(
        Math.round((data?.viewTrackAndTrackActionDatatags?.nodes).length / 2)
      );
    }
  }, [data]);

  const getSelectedTags = (item: any) => {
    const exist = dataTagsList?.find((val: any) => val === item?.dataTags);
    return exist ? true : false;
  };
  return (
    <View style={{ flexDirection: "row" }}>
      <ScrollView
        horizontal
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingLeft: 20, marginTop: 10 }}
      >
        {numColumns >= 2 ? (
          <FlatList
            key={"_"}
            scrollEnabled={false}
            contentContainerStyle={{
              alignSelf: "flex-start",
              height: 110,
            }}
            numColumns={numColumns}
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}
            data={data?.viewTrackAndTrackActionDatatags?.nodes}
            renderItem={({ item }: any) => (
              <TouchableOpacity onPress={() => handleCategory(item)}>
                {item?.dataTags?.includes("explore-") && (
                  <View style={styles.platormStyle}>
                    <Text
                      style={
                        getSelectedTags(item)
                          ? styles.selectedtags
                          : styles.tags
                      }
                    >
                      {item?.dataTags?.split("-")[1]}
                    </Text>
                  </View>
                )}
              </TouchableOpacity>
            )}
          />
        ) : (
          <FlatList
            key={"#"}
            scrollEnabled={false}
            horizontal={true}
            contentContainerStyle={{
              alignSelf: "flex-start",
            }}
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}
            data={data?.viewTrackAndTrackActionDatatags?.nodes}
            renderItem={({ item }: any) => (
              <TouchableOpacity
                style={styles.platormStyle}
                onPress={() => {
                  handleCategory(item);
                }}
              >
                {item?.dataTags?.includes("explore-") && (
                  <View
                    style={[
                      getSelectedTags(item) ? styles.selectedtags : styles.tags,
                    ]}
                  >
                    <Text style={{}}>{item?.dataTags?.split("-")[1]}</Text>
                  </View>
                )}
              </TouchableOpacity>
            )}
          />
        )}
      </ScrollView>
    </View>
  );
};
export default TagsComponent;
