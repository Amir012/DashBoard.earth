import React from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { styles } from "../../HomeScreen/styles";

interface RenderTabsProps {
  selectedItem: number;
  userNeighborhood: string;
  handleItemClick: (itemId: number) => void;
  scrollTabsRef?: any;
  neighborhoodText?: string;
  ImpactText?: string;
  LAText?: string;
}

type Tab = {
  id: number;
  text: string | null;
  translationText: string | null | undefined;
};

export const RenderTabs: React.FC<RenderTabsProps> = ({
  selectedItem,
  userNeighborhood,
  handleItemClick,
  scrollTabsRef,
  neighborhoodText,
  ImpactText,
  LAText,
}) => {
  const getTabs = (): Tab[] => {
    const neighborhoodTab = userNeighborhood
      ? { id: 1, text: userNeighborhood, translationText: userNeighborhood }
      : { id: 1, translationText: neighborhoodText, text: "Neighborhood" };

    return [
      { id: 0, translationText: ImpactText, text: "Your impact" },
      neighborhoodTab,
      { id: 2, translationText: LAText, text: "LA County" },
    ];
  };

  const parseHeaderText = (text?: string | null) => {
    if (text == null) return text;

    return text?.length < 23 ? text : `${text?.substring(0, 22)}...`;
  };

  const items = getTabs();

  return (
    <View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={[styles.scrollView]}
        ref={scrollTabsRef}
      >
        <View style={styles.CompostContainer}>
          {items?.map((item) => {
            const title =
              item.translationText !== undefined
                ? item.translationText
                : parseHeaderText(item.text ?? null) ?? "Tab name missing";
            return (
              <TouchableOpacity
                key={item.id}
                onPress={() => handleItemClick(item.id)}
                style={[
                  styles.item,
                  selectedItem === item.id && styles?.selectedItem,
                  { paddingRight: item.id === 3 ? 30 : 16 },
                ]}
              >
                <Text
                  numberOfLines={1}
                  ellipsizeMode="tail"
                  style={[
                    styles.itemText,
                    { opacity: selectedItem === item.id ? 1 : 0.5 },
                  ]}
                >
                  {title}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
};
