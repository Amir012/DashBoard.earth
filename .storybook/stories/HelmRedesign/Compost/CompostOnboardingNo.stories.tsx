import React from "react";
import { Progress } from "../../../../screens/HelmRedesign/Onboarding/Components/HeaderComponent";
import ForkNext from "../../../../screens/HelmRedesign/Onboarding/Components/NextFork";
import ForkLast from "../../../../screens/HelmRedesign/Onboarding/Components/ForkLast";

export default {
  title: "HelmRedesign/Compost/Onboarding/No",
};

export const CompostNo1 = {
  name: "Compost No Flow 1",
  render: () => (
    <ForkNext
    onBackPress={()=>{}}
    onNextPress={()=>{}}
    titleText={"No problem!"}
    bodyText1={"Composting is easier than you think, and it makes a huge impact towards LA’s climate goals."}
    headerImageSource={require("../../../../assets/images/Fork_Image5.png")}
    ButtonText={"Continue"}
    headerProgress={Progress.secondStep}
  />
  ),
};
export const CompostNo2 = {
  name: "Compost No Flow 2",
  render: () => (
    <ForkNext
    onBackPress={()=>{}}
    onNextPress={()=>{}}
    bodyText1="LA County is trying to divert 95% of trash away from landfills by 2028. 
    Food waste is a huge contributor to the landfill, and your composting can help!"
    headerImageSource={require("../../../../assets/images/Fork_Image3.png")}
    ButtonText={"Continue"}
    headerProgress={Progress.fourthStep}
  />
  ),
};
export const CompostNo3 = {
  name: "Compost No Flow 3",
  render: () => (
    <ForkLast
    headerImageSource={require("../../../../assets/images/Fork_Image4.png")}
    onBackPress={()=>{}}
    onNextPress={()=>{}}
    loading={false}
    titleText={"Subtitle Text"}
    headerText1={"Here’s how you can get started"}
    list1Text={"Choose a place to put your food scraps"}
    list2Text={"Make it unstinky"}
    list3Text={"Decide where to drop it off"}
    answerText1={"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut"}
    answerText2={"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut"}
    answer3Text={"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut"}
    headerProgress={Progress.fifthStep}
    onText1Press={()=>{}}
    onText2Press={()=>{}}
    onText3Press={()=>{}}
  />
  ),
};