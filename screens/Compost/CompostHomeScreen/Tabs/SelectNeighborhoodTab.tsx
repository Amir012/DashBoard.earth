import React, { PropsWithRef, useCallback, useEffect, useState } from "react";
import { View, Text, TextInput, FlatList, StyleSheet, Keyboard } from "react-native";
import MagnifyingGlass from "../../../../assets/svg/MagnifyingGlass.svg";

import { useRecoilValue } from "recoil";
import { LanguageTranslation } from "utils/LanguageData";
import { LanguageData } from "services/state";
import { LA } from "components/Neighborhood";
import { TouchableOpacity } from "react-native-gesture-handler";
import { Neighborhood } from "types/userTypes";
import { useUserSettings } from "context/UserProvider";
import { analyticsService } from "services/analytics";
import { LoggedInUserId } from "../../../../services/state";

const SelectNeighborhoodTab = React.forwardRef<TextInput>(({  }, ref) => {
  const languages = useRecoilValue(LanguageData);
  const [searchText, setSearchText] = useState("");
  const [neighborhoods, setNeighborhoods] = useState<Neighborhood[]>([]);
  const { updateCurrentNeighborhood } = useUserSettings();
  const [keyboardHeight, setKeyboardHeight] = useState<number>(0);
  const [keyboardVisible, setKeyboardVisible] = useState<boolean>(false);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  
  const handleSearch = (text: string) => {
    setSearchText(text);
    filterNeighborhoods(text);
  };

  const filterNeighborhoods = (text?: string) => {
    const filtered = text
      ? LA?.filter((item: any) =>
        item?.neighborhood?.toLowerCase()?.includes(text?.toLowerCase())
      )
      : LA;

    setNeighborhoods(filtered);
  };

  useEffect(() => {
    filterNeighborhoods();

    const keyboardDidShowListener = Keyboard.addListener(
      "keyboardDidShow",
      (event: any) => {
        setKeyboardHeight(event.endCoordinates.height);
        setKeyboardVisible(true);
      }
    );
    const keyboardDidHideListener = Keyboard.addListener(
      "keyboardDidHide",
      () => {
        setKeyboardVisible(false);
      }
    );
    return () => {
      keyboardDidHideListener.remove();
      keyboardDidShowListener.remove();
    };
  }, []);

  const onSelectNeighborhood = useCallback((selectedNeighborhood: Neighborhood) => {
    updateCurrentNeighborhood(selectedNeighborhood);
    analyticsService.setMixpanelUserProfile({
      neighborhood: selectedNeighborhood.neighborhood,
    });
    analyticsService.setCioUserProfile(loggedInUserId, {
      neighborhood: selectedNeighborhood.neighborhood,
    });
    analyticsService.track({
      event: "user_neighborhood",
      eventProperties: {
        neighborhood: selectedNeighborhood.neighborhood,
      },
      userId: loggedInUserId,
    });
  }, [updateCurrentNeighborhood]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text
          style={styles.headerText}
        >
          {LanguageTranslation("NEIGHBORHOOD_TAB_SEARCH_HEADER", languages)}
        </Text>
      </View>
      <View
        style={styles.selectorContainer}
      >
        <View
          style={styles.inputContainer}
        >
          <View style={styles.inputIcon}>
            <MagnifyingGlass />
          </View>
          <View style={styles.input}>
            <TextInput
              ref={ref}
              style={styles.inputText}
              placeholder={
                LanguageTranslation(
                  "NEIGHBORHOOD_TAB_SEARCH_BAR",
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
      <View style={[styles.neighborhoodList, keyboardVisible ? { minHeight: 200 } : null]}>
        {neighborhoods?.length === 0 ? (
          <View
            style={styles.notFound}
          >
            <Text style={styles.notFoundText}>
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
                style={styles.listItem}
              >
                <Text
                  style={styles.listItemText}
                >
                  {item.neighborhood}
                </Text>
              </TouchableOpacity>
            )}
          />
        )}
        {
          keyboardVisible &&
          <View style={{ height: keyboardHeight + 20 }} />
        }
      </View>
    </View>
  );
});

export default SelectNeighborhoodTab;

const styles = StyleSheet.create({
  listItemText: {
    color: "#000",
    fontFamily: "gilroy-medium",
    fontSize: 16,
    fontWeight: "500",
    lineHeight: 22,
  },
  listItem: {
    paddingHorizontal: 8,
    paddingVertical: 16,
    borderBottomColor: "#EEEFEF",
    borderBottomWidth: 1,
  },
  notFoundText: {
    fontFamily: "gilroy-medium",
    color: "#00000099",
  },
  notFound: {
    flexDirection: "row",
    justifyContent: "center",
    paddingTop: 10,
  },
  neighborhoodList: {
    marginTop: 10,
    flex: 1,
  },
  inputText: {
    color: "#253837",
    fontFamily: "gilroy-medium",
    fontSize: 16,
    fontWeight: "500",
    lineHeight: 22,
    textAlignVertical: "top",
    paddingTop: 0,
    paddingBottom: 2,
    height: 26,
  },
  input: {
    flex: 1,
    justifyContent: "center",
  },
  inputIcon: { paddingRight: 8, },
  inputContainer: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "#EEEFEF",
    borderRadius: 16,
    paddingLeft: 16,
    paddingVertical: 12,
    paddingRight: 32,
  },
  selectorContainer: {
    flexDirection: "row",
    paddingTop: 20,
  },
  headerText: {
    fontFamily: "gilroy-bold",
    color: "#253837",
    fontSize: 26,
    fontWeight: "600",
    lineHeight: 28,
  },
  header: { flexDirection: "row", },
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 20,
  },
})