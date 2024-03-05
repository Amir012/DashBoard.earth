import React, { useCallback, useEffect } from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { styles } from "../../HomeScreen/styles";

interface RenderTabsProps {
  selectedItem: number;
  userNeighborhood: string;
  handleItemClick?: (itemId: number) => void;
  scrollTabsRef?: any;
  neighborhoodText?: string;
  ImpactText?: string;
  LAText?: string;
}

export const RenderTabs: React.FC<RenderTabsProps> = ({
  selectedItem,
  userNeighborhood,
  handleItemClick,
  scrollTabsRef,
  neighborhoodText,
  ImpactText,
  LAText,
}) => {
  
  const getTabs = useCallback(() => {
    const neighborhoodTab = userNeighborhood
      ? { id: 1, text: userNeighborhood }
      : { id: 1, translationText: neighborhoodText };

    return [
      { id: 0, translationText: ImpactText },
      neighborhoodTab,
      { id: 2, translationText: LAText },
    ];
  }, [userNeighborhood, neighborhoodText, ImpactText, LAText]);
  const parseHeaderText = (text?: string) => {
    if (!text) return text;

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
            const title = item.translationText
              ? item?.translationText
              : parseHeaderText(item?.text) ?? "Tab name missing";
            return (
              <TouchableOpacity
                key={item?.id}
                onPress={() => handleItemClick(item?.id)}
                style={[
                  styles.item,
                  selectedItem === item?.id && styles?.selectedItem,
                  { paddingRight: item?.id === 3 ? 30 : 16 },
                ]}
              >
                <Text
                  numberOfLines={1}
                  ellipsizeMode="tail"
                  style={[
                    styles.itemText,
                    { opacity: selectedItem === item?.id ? 1 : 0.5 },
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
