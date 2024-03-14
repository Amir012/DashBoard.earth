import PlantOnBoarding1 from "./PlantOnboarding1";

interface PlantOnBoardingProps {
  bodyText: string;
  continueText: string;
  onBackPress: () => void;
  onNextPress: () => void;
  image?:any;
}

const PlantOnBoarding = ({
  bodyText,
  continueText,
  onBackPress,
  onNextPress,
  image,
}: PlantOnBoardingProps) => {
  return (
    <PlantOnBoarding1
      imageSource={image}
      onBackPress={onBackPress}
      bodyText={bodyText}
      continueText={continueText}
      onNextPress={onNextPress}
    />
  );
};

export default PlantOnBoarding;
