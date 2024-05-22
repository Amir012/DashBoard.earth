import React from "react";
import WelcomeScreen from '../../../screens/HelmRedesign/Home/Welcome';
import NiceWorkScreen from '../../../screens/HelmRedesign/components/NiceWorkScreen'
export default {
  title: "HelmRedesign/Screen",
};

export const Welcome_Screen = {
  name: "Welcome Screen",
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
export const NiceWork = {
  name: "Welcome Screen",
  render: () => {
    return (
        <NiceWorkScreen
        count={7}
        Heading={"Nice work!"}
        BodyText={"You’ve earned 2 points for signing up! Each point is a ticket into this week’s prize. Take your first climate action to earn more points and see your impact grow!"}
        prizecardTitle={"This Week's PRIZE"}
        PrizeCardDescription={"Win a $100 Farmer’s Market Gift Certificate"}
    />
      );
  },
};
