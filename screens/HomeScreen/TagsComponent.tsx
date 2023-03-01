import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity,ScrollView } from "react-native";
import { styles } from "./styles";
import {useQuery } from "@apollo/client";
import {
  AVAI,
} from "modules/Program";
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
        contentContainerStyle={{ paddingLeft: 21,marginTop:10 }}>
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
            // height: 110,
          }}
          numColumns={numColumns}
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
          data={data?.viewTrackAndTrackActionDatatags?.nodes}
          renderItem={({ item }: any) => (
            <TouchableOpacity
            onPress={() => {handleCategory(item)}}
            >
              <View style={[{ paddingRight: 6, marginBottom: 11 },id === item?.dataTags
                    ? styles.selectedtags
                     :styles.tags]}>
                <Text style={
                  {}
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
