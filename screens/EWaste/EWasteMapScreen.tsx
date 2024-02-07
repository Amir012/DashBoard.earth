import EWasteMap from "./components/EWasteMap";

interface EWasteMapScreenProps {
  navigation: any;
}

const EWasteMapScreen = ({ navigation }: EWasteMapScreenProps) => {
  return (
    <EWasteMap
      onBackPress={() => {
        navigation.goBack();
      }}
    />
  );
};

export default EWasteMapScreen;
