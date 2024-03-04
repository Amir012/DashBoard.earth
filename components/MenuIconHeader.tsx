import { TouchableOpacity } from "react-native";
import PersonMenu from "../assets/svg/PersonMenu.svg";
import React from "react";
interface Props{
  onPress?:()=>void;
}
const MenuIconHeader:React.FC<Props> = ({onPress}) => {
  
  return (
    <TouchableOpacity onPress={() => {onPress}}>
      <PersonMenu />
    </TouchableOpacity>
  );
};

export default MenuIconHeader;
