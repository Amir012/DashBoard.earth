import React, { useCallback, useMemo, useState } from "react";

import { BottomSheetBackdrop } from "@gorhom/bottom-sheet";
import { View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";

import CheckCircle2 from "../../../assets/svg/CheckCircle2.svg";
import SubmitArrow from "../../../assets/svg/SubmitArrow.svg";
import Colors from "../../../constants/Colors";
import { PrizeCardBottomSheet } from "../../../screens/HelmRedesign/components/PrizeCardBottomSheet";
import PrimaryButton from "../../../screens/HelmRedesign/components/PrimaryButton";
import PrimaryIconButton from "../../../screens/HelmRedesign/components/PrimaryIconButton";
import { PrizeCard } from "../../../screens/HelmRedesign/components/PrizeCard";
import SecondaryButton from "../../../screens/HelmRedesign/components/SecondaryButton";
import SmallPrimaryButton from "../../../screens/HelmRedesign/components/SmallPrimaryButton";
import SmallPrimaryIconButton from "../../../screens/HelmRedesign/components/SmallPrimaryIconButton";
import SmallSecondaryButton from "../../../screens/HelmRedesign/components/SmallSecondaryButton";
import SmallSecondaryIconButton from "../../../screens/HelmRedesign/components/SmallSecondaryIconButton";
import { TrackSection } from "../../../screens/HelmRedesign/components/types";
import { useBottomSheet } from "../../../screens/HelmRedesign/components/BottomSheet";

export default {
  title: "HelmRedesign/Components",
};

export const PrimaryButtonStory = {
  name: "Primary Button",
  render: () => {
    const [modalVisible, setModalVisible] = useState(false);
    const handleButtonPress = () => {
      setModalVisible(true);
    };

    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          paddingHorizontal: 20,
        }}
      >
        <PrimaryButton
          onPress={handleButtonPress}
          titleText={"Button"}
          disable={modalVisible}
        />
      </View>
    );
  },
};

export const PrimaryIconButtonStory = {
  name: "Primary Icon Button",
  render: () => {
    const [modalVisible, setModalVisible] = useState(false);
    const handleButtonPress = () => {
      setModalVisible(true);
    };

    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          paddingHorizontal: 20,
        }}
      >
        <PrimaryIconButton
          onPress={handleButtonPress}
          titleText={"Button"}
          disable={modalVisible}
          icon={<SubmitArrow />}
        />
      </View>
    );
  },
};

export const SecondaryButtonStory = {
  name: "Secondary Button",
  render: () => {
    const [modalVisible, setModalVisible] = useState(false);
    const handleButtonPress = () => {
      setModalVisible(true);
    };

    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          paddingHorizontal: 20,
        }}
      >
        <SecondaryButton
          onPress={handleButtonPress}
          titleText={"Button"}
          disable={modalVisible}
        />
      </View>
    );
  },
};

export const SmallPrimaryButtonStory = {
  name: "Small Primary Button",
  render: () => {
    const [modalVisible, setModalVisible] = useState(false);
    const handleButtonPress = () => {
      setModalVisible(true);
    };

    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          paddingHorizontal: 20,
        }}
      >
        <SmallPrimaryButton
          onPress={handleButtonPress}
          titleText={"Button"}
          disable={modalVisible}
        />
      </View>
    );
  },
};

export const SmallPrimaryIconButtonStory = {
  name: "Small Primary Icon Button",
  render: () => {
    const [modalVisible, setModalVisible] = useState(false);
    const handleButtonPress = () => {
      setModalVisible(true);
    };

    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          paddingHorizontal: 20,
        }}
      >
        <SmallPrimaryIconButton
          onPress={handleButtonPress}
          titleText={"Button"}
          disable={modalVisible}
          icon={<SubmitArrow />}
        />
      </View>
    );
  },
};

export const SmallSecondaryButtonStory = {
  name: "Small Secondary Button",
  render: () => {
    const [modalVisible, setModalVisible] = useState(false);
    const handleButtonPress = () => {
      setModalVisible(true);
    };

    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          paddingHorizontal: 20,
        }}
      >
        <SmallSecondaryButton
          onPress={handleButtonPress}
          titleText={"Button"}
          disable={modalVisible}
        />
      </View>
    );
  },
};

export const SmallSecondaryIconButtonStory = {
  name: "Small Secondary Icon Button",
  render: () => {
    const [modalVisible, setModalVisible] = useState(false);
    const handleButtonPress = () => {
      setModalVisible(true);
    };

    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          paddingHorizontal: 20,
        }}
      >
        <SmallSecondaryIconButton
          onPress={handleButtonPress}
          titleText={"Button"}
          disable={modalVisible}
          icon={<CheckCircle2 />}
        />
      </View>
    );
  },
};
export const PrizeCardstory = {
  name: "Prize Card",
  render: () => (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 15,
        backgroundColor: Colors.cream,
      }}
    >
      <PrizeCard
        title={"This Week's PRIZE"}
        description={
          "Win a $100 Farmer’s Market\nGift Certificate eat green and enjoy\nbeing outside, keep talking to see w.."
        }
        ticketText={"My Tickets"}
        onPress={() => {}}
        count={"13"}
      />
    </View>
  ),
};
export const BottomSheet = {
  name: "Bottom Sheet",
  render: (bottomSheetRef: any) => {
    const [bottomSheetIndex, setBottomSheetIndex] = useState(-1);
    const snapPoints = useMemo(() => {
      return ["35%", "50%", "70%"];
    }, []);
    const handleOpenBottomSheet = () => {
      bottomSheetRef.current?.expand();
      setBottomSheetIndex(2);
    };
    const renderBackdrop = useCallback(
      (props) => (
        <BottomSheetBackdrop
          {...props}
          disappearsOnIndex={1}
          appearsOnIndex={2}
        />
      ),
      []
    );
    return (
      <GestureHandlerRootView style={{ flex: 1 }}>
        <View style={{ paddingHorizontal: 16 }}>
          <PrimaryButton
            titleText="Separate Food Scraps"
            onPress={handleOpenBottomSheet}
            loading={false}
          />
        </View>
        <PrizeCardBottomSheet
          index={bottomSheetIndex}
          bottomSheetRef={bottomSheetRef}
          snapPoints={snapPoints}
          renderBackdrop={renderBackdrop}
          headingText="This Week’s Prize"
          description="Win a $100 Farmer’s Market\nGift Certificate eat green and enjoy being out side"
          listHeading="How It Works"
        />
      </GestureHandlerRootView>
    );
  },
};

export const TrackActionSheetStory = () => {
  const { ref: bottomSheetRef, openSheet, sheetIndex } = useBottomSheet();

  const sections: TrackSection[] = [
    {
      sectionTitle: "Everyday Habits",
      items: [
        {
          title: "Separate Food Scraps",
          tickets: 1,
        },
        {
          title: "Take car-free transport",
          tickets: 3,
        },
        {
          title: "Eat meatless meals",
          tickets: 2,
        },
      ],
    },
    {
      sectionTitle: "Impactful Actions",
      items: [
        {
          title: "Recycle old electronics",
          tickets: 50,
        },
        {
          title: "Lower your energy bill",
          tickets: 20,
        },
      ],
    },
  ];

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <View style={{ paddingHorizontal: 16 }}>
        <PrimaryButton titleText="Open" onPress={openSheet} loading={false} />
      </View>

      <TrackActionSheet
        bottomSheetRef={bottomSheetRef}
        index={sheetIndex}
        sections={sections}
      />
    </GestureHandlerRootView>
  );
};