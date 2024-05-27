import Avatar1 from "../images/avatar1x28.svg";
import Avatar2 from "../images/avatar2x28.svg";
import Avatar3 from "../images/avatar3x28.svg";
import Avatar4 from "../images/avatar4x28.svg";

import Avatar1Big from "../images/avatar1x90.svg";
import Avatar2Big from "../images/avatar2x90.svg";
import Avatar3Big from "../images/avatar3x90.svg";
import Avatar4Big from "../images/avatar4x90.svg";

const avatarImages = [Avatar1, Avatar2, Avatar3, Avatar4];
const avatarImagesBig = [Avatar1Big, Avatar2Big, Avatar3Big, Avatar4Big];

export function userNameToAvatarImage(userName: string, size: "small" | "big") {
  const length = userName.length;
  const avatarNumber = length % 4;

  if (size === "small") {
    return avatarImages[avatarNumber];
  }

  return avatarImagesBig[avatarNumber];
}
