import React from "react";

import { GraduatingScreen as GraduatingScreenComp } from "../../../../screens/HelmRedesign/GraduatingScreen";
import { EarningsItemType } from "../../../../screens/HelmRedesign/GraduatingScreen/components/types";

export default {
  title: "Avatar/Screens",
};

const earnings: EarningsItemType[] = [
  {
    name: "Tracked Compost",
    stars: 12,
    timesDone: 12,
  },
  {
    name: "Planted a Tree",
    stars: Math.floor(Math.random() * 30),
    timesDone: Math.floor(Math.random() * 30),
  },
  {
    name: "Recycled Plastic",
    stars: Math.floor(Math.random() * 30),
    timesDone: Math.floor(Math.random() * 30),
  },
  {
    name: "Used Public Transport",
    stars: Math.floor(Math.random() * 30),
    timesDone: Math.floor(Math.random() * 30),
  },
  {
    name: "Reduced Energy Consumption",
    stars: Math.floor(Math.random() * 30),
    timesDone: Math.floor(Math.random() * 30),
  },
  {
    name: "Cleaned a Public Area",
    stars: Math.floor(Math.random() * 30),
    timesDone: Math.floor(Math.random() * 30),
  },
];

export const GraduatingScreen = {
  name: "Graduating Screen",
  render: () => (
    <GraduatingScreenComp
      avatarName="Cabby"
      imageSource={require("./images/cabby.png")}
      stars={40}
      earnings={earnings}
    />
  ),
};
