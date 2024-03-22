import PlantOnBoarding1 from "./PlantOnboarding1";

interface PlantOnBoardingProps {
  Loading:any;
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
  Loading,
}: PlantOnBoardingProps) => {
  return (
    <PlantOnBoarding1
    Loading={Loading}
      imageSource={image}
      onBackPress={onBackPress}
      bodyText={bodyText}
      continueText={continueText}
      onNextPress={onNextPress}
    />
  );
};

export default PlantOnBoarding;
