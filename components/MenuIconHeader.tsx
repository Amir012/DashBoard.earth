import { TouchableOpacity } from "react-native";
import PersonMenu from "../assets/svg/PersonMenu.svg";
import { useNavigation } from "@react-navigation/native";

const MenuIconHeader = () => {
  const navigation = useNavigation<any>();
  
  return (
    <TouchableOpacity onPress={() => {
      navigation.navigate("CompostHomeDrawer");
    }}>
      <PersonMenu />
    </TouchableOpacity>
  );
};

export default MenuIconHeader;
