import { TouchableOpacity } from "react-native";
import List from "../assets/svg/List.svg";

const MenuIconHeader = ({ onPress }: { onPress: () => void }) => {
  return (
    <TouchableOpacity onPress={() => {}}>
      <List />
    </TouchableOpacity>
  );
};

export default MenuIconHeader;
