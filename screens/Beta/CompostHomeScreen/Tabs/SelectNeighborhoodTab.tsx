import React, { useCallback, useEffect, useState } from "react";
import { View, Text, TextInput, FlatList } from "react-native";
import MagnifyingGlass from "../../../../assets/svg/MagnifyingGlass.svg";

import { useRecoilValue } from "recoil";
import { LanguageTranslation } from "utils/LanguageData";
import { LanguageData, LoggedInUserId } from "services/state";
import { LA } from "components/Neighborhood";
import { TouchableOpacity } from "react-native-gesture-handler";
import { Neighborhood } from "types/userTypes";
import { useUserSettings } from "context/UserSettingsProvider";

const SelectNeighborhoodTab: React.FC = ({}) => {
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const languages = useRecoilValue(LanguageData);
  const [searchText, setSearchText] = useState("");
  const [neighborhoods, setNeighborhoods] = useState<Neighborhood[]>([]);
  const { updateCurrentNeighborhood } = useUserSettings();

  const handleSearch = (text: string) => {
    setSearchText(text);
    filterNeighborhoods(text);
  };

  const filterNeighborhoods = (text?: string) => {
    const filtered = text
      ? LA?.filter((item) =>
          item?.neighborhood?.toLowerCase()?.includes(text?.toLowerCase())
        )
      : LA;

    setNeighborhoods(filtered);
  };

  useEffect(() => {
    filterNeighborhoods();
  }, []);

  const onSelectNeighborhood = useCallback((selectedNeighborhood: Neighborhood) => {
    updateCurrentNeighborhood(selectedNeighborhood);
  }, []);

  return (
    <View style={{ flex: 1, paddingHorizontal: 16, paddingTop: 20 }}>
      <View style={{ flexDirection: "row" }}>
        <Text
          style={{
            fontFamily: "gilroy-bold",
            color: "#253837",
            fontSize: 26,
            fontWeight: "600",
            lineHeight: 28,
          }}
        >
          {LanguageTranslation("NEIGHBORHOOD_TAB_SEARCH_HEADER", languages)}
        </Text>
      </View>
      <View
        style={{
          flexDirection: "row",
          paddingTop: 20,
        }}
      >
        <View
          style={{
            flex: 1,
            flexDirection: "row",
            backgroundColor: "#EEEFEF",
            borderRadius: 16,
            paddingLeft: 16,
            paddingVertical: 12,
            paddingRight: 32,
          }}
        >
          <View style={{ paddingRight: 8 }}>
            <MagnifyingGlass />
          </View>
          <View style={{ flex: 1, justifyContent: "center" }}>
            <TextInput
              style={{
                color: "#253837",
                fontFamily: "gilroy-medium",
                fontSize: 16,
                fontWeight: "500",
                lineHeight: 22,
                textAlignVertical: "top",
                paddingTop: 0,
                paddingBottom: 2,
                height: 26,
              }}
              placeholder={
                LanguageTranslation(
                  "ONBOARDING_SEARCH_NEIGHBORHOOD",
                  languages
                ) || "Search"
              }
              placeholderTextColor={"#616F6E"}
              value={searchText}
              onChangeText={handleSearch}
            />
          </View>
        </View>
      </View>
      <View style={{ marginTop: 10, flex: 1, minHeight: 200 }}>
        {neighborhoods?.length === 0 ? (
          <View
            style={{
              flexDirection: "row",
              justifyContent: "center",
              paddingTop: 10,
            }}
          >
            <Text style={{ fontFamily: "gilroy-medium", color: "#00000099" }}>
              {LanguageTranslation("SETTINGS_NO_NEIGHBORHOOD", languages)}
            </Text>
          </View>
        ) : (
          <FlatList
            data={neighborhoods}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <TouchableOpacity
                onPress={() => onSelectNeighborhood(item)}
                style={{
                  paddingHorizontal: 8,
                  paddingVertical: 16,
                  borderBottomColor: "#EEEFEF",
                  borderBottomWidth: 1,
                }}
              >
                <Text
                  style={{
                    color: "#000",
                    fontFamily: "gilroy-medium",
                    fontSize: 16,
                    fontWeight: "500",
                    lineHeight: 22,
                  }}
                >
                  {item.neighborhood}
                </Text>
              </TouchableOpacity>
            )}
          />
        )}
      </View>
    </View>
  );
};

export default SelectNeighborhoodTab;
