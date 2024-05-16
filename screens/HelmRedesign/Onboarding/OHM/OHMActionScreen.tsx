import OhmConnectSteps from "./Component/OhmConnectSteps";
interface props {
  route?: any;
}
const OHMActionScreen = ({ route }: props)=> {
  return (
    <>
      <OhmConnectSteps
      headerstyle={false}
      headerText="Lower your energy bill"
      title={"Step 1"}
      step1NameText={"Sign up for OhmConnect"}
      step1BodyText={"You’ll enter your zip code, link your SCE or SDG&E account to OhmConnect, and answer a few questions about your energy usage."}
      onStep1ActionPress={() => { }}
      urlheading={"Sign up for Ohm Connect"}
      step2NameText={"Step 2"}
      step2TitleText={"Take a screenshot"}
      step2BodyText={"Once you’ve made your account, grab a screenshot of your OhmConnect home page to show us you’ve signed up."}
      step3TitleText={"Step 3"}
      step3ActionText="Upload screenshot"
      step3BodyText={"Return to this page, upload your screenshot, and earn 20 points!"}
      onButtonPress={()=>{}} 
      buttonText={"Upload Screenshot"}
      />
    </>
  );
};

export default OHMActionScreen;
