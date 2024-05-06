import React, { useState } from "react";
import { View } from "react-native";
import PrimaryButton from "../../../screens/HelmRedesign/components/PrimaryButton";
import PrimaryIconButton from "../../../screens/HelmRedesign/components/PrimaryIconButton";
import SubmitArrow from "../../../assets/svg/SubmitArrow.svg";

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
        <PrimaryButton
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
        <PrimaryButton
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
        <PrimaryButton
          onPress={handleButtonPress}
          titleText={"Button"}
          disable={modalVisible}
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
        <PrimaryButton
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
        <PrimaryButton
          onPress={handleButtonPress}
          titleText={"Button"}
          disable={modalVisible}
        />
      </View>
    );
  },
};