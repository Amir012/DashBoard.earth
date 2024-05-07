import React, { useState } from "react";
import { View } from "react-native";
import PrimaryButton from "../../../screens/HelmRedesign/components/PrimaryButton";
import PrimaryIconButton from "../../../screens/HelmRedesign/components/PrimaryIconButton";
import SecondaryButton from "../../../screens/HelmRedesign/components/SecondaryButton";
import SmallPrimaryButton from "../../../screens/HelmRedesign/components/SmallPrimaryButton";
import SmallPrimaryIconButton from "../../../screens/HelmRedesign/components/SmallPrimaryIconButton";
import SmallSecondaryButton from "../../../screens/HelmRedesign/components/SmallSecondaryButton";
import SmallSecondaryIconButton from "../../../screens/HelmRedesign/components/SmallSecondaryIconButton";
import SubmitArrow from "../../../assets/svg/SubmitArrow.svg";
import CheckCircle2 from "../../../assets/svg/CheckCircle2.svg";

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