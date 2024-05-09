import { View, Text, TouchableOpacity } from "react-native";
import GlobeLogo from "../components/GlobeLogo";
import PrimaryIconButton from "../components/PrimaryIconButton";
import Apple2 from "../../../assets/svg/Apple2.svg";
import Google2 from "../../../assets/svg/Google2.svg";
import Facebook2 from "../../../assets/svg/Facebook2.svg";
import PaperPlane from "../../../assets/svg/PaperPlane.svg";

interface Props {
    titleText: string;
    onSelectAppleLogin: () => void;
    appleLoginText: string;
    onSelectGoogleLogin: () => void;
    googleLoginText: string;
    onSelectFacebookLogin: () => void;
    facebookLoginText: string;
    onSelectEmailLogin: () => void;
    emailLoginText: string;
    haveAccountText: string;
    signInLinkText: string;
    termsText: string;
    termsLinkText: string;
}

const ChooseAuthentication = ({
  titleText,
  onSelectAppleLogin,
  appleLoginText,
  onSelectGoogleLogin,
  googleLoginText,
  onSelectFacebookLogin,
  facebookLoginText,
  onSelectEmailLogin,
  emailLoginText,
  haveAccountText,
  signInLinkText,
  termsText,
  termsLinkText,
}: Props) => {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: "#F2F1EF",
      }}
    >
      <View
        style={{
          height: 330,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <GlobeLogo />
      </View>
      <View>
        <Text>{titleText}</Text>
      </View>
      <View style={{ width: "100%", paddingHorizontal: 20 }}>
        <View>
          <PrimaryIconButton titleText={appleLoginText} onPress={onSelectAppleLogin} icon={<Apple2 />} />
        </View>
        <View style={{ paddingTop: 20 }}>
          <PrimaryIconButton titleText={googleLoginText} onPress={onSelectGoogleLogin} icon={<Google2 />} />
        </View>
        <View style={{ paddingTop: 20 }}>
          <PrimaryIconButton titleText={facebookLoginText} onPress={onSelectFacebookLogin} icon={<Facebook2 />} />
        </View>
        <View style={{ paddingTop: 20 }}>
          <PrimaryIconButton titleText={emailLoginText} onPress={onSelectEmailLogin} icon={<PaperPlane />} />
        </View>
      </View>
      <View style={{ flexDirection: "row" }}>
        <Text>{haveAccountText}</Text>
        <TouchableOpacity>
          <Text>{signInLinkText}</Text>
        </TouchableOpacity>
      </View>
      <View style={{ flexDirection: "row" }}>
        <Text>{termsText}</Text>
        <TouchableOpacity>
          <Text>{termsLinkText}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ChooseAuthentication;
