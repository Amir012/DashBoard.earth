import React, { useState } from "react";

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
import { TrackActionSheet } from "../../../screens/HelmRedesign/components/TrackActionSheet";
import WelcomeScreen from '../../../screens/HelmRedesign/Welcome'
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
  render: () => {
    const { ref: bottomSheetRef, openSheet, sheetIndex } = useBottomSheet();

    return (
      <GestureHandlerRootView style={{ flex: 1 }}>
        <View style={{ paddingHorizontal: 16 }}>
          <PrimaryButton
            titleText="Separate Food Scraps"
            onPress={openSheet}
            loading={false}
          />
        </View>
        <PrizeCardBottomSheet
          index={sheetIndex}
          bottomSheetRef={bottomSheetRef}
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
          rewardAmount: 1,
        },
        {
          title: "Take car-free transport",
          rewardAmount: 3,
        },
        {
          title: "Eat meatless meals",
          rewardAmount: 2,
        },
      ],
    },
    {
      sectionTitle: "Impactful Actions",
      items: [
        {
          title: "Recycle old electronics",
          rewardAmount: 50,
        },
        {
          title: "Lower your energy bill",
          rewardAmount: 20,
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
export const WelComeScreen = {
  name: "Welcome SCreen",
  render: () => {
    return (
        <WelcomeScreen 
        count={12}
        Heading={"Welcome!"}
        BodyText={"You’ve earned 2 points for signing up! Each point is a ticket into this week’s prize. Take your first climate action to earn more points and see your impact grow!"}
    />
      );
  },
};
