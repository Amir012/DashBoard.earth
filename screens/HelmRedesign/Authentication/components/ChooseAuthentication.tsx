import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Platform,
} from "react-native";
import PrimaryIconButton from "../../components/PrimaryIconButton";
import Apple2 from "../../../../assets/svg/Apple2.svg";
import Google2 from "../../../../assets/svg/Google2.svg";
import Facebook2 from "../../../../assets/svg/Facebook2.svg";
import PaperPlane from "../../../../assets/svg/PaperPlane.svg";
import Globe from "../../../../assets/svg/Globe.svg";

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
  appleLoading: boolean;
  googleLoading: boolean;
  facebookLoading: boolean;
  onSignInLinkPress: () => void;
  onTermsLinkPress: () => void;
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
  onSignInLinkPress,
  termsText,
  termsLinkText,
  appleLoading,
  googleLoading,
  facebookLoading,
  onTermsLinkPress,
}: Props) => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.logo}>
        <Globe width={220} height={206} />
      </View>
      <View style={styles.title}>
        <Text style={styles.titleText}>{titleText}</Text>
      </View>
      <View style={styles.actions}>
        {Platform.OS === "ios" && (
          <View>
            <PrimaryIconButton
              disable={appleLoading}
              titleText={appleLoginText}
              onPress={onSelectAppleLogin}
              icon={<Apple2 />}
            />
          </View>
        )}
        <View style={styles.button}>
          <PrimaryIconButton
            disable={googleLoading}
            titleText={googleLoginText}
            onPress={onSelectGoogleLogin}
            icon={<Google2 />}
          />
        </View>
        <View style={styles.button}>
          <PrimaryIconButton
            disable={facebookLoading}
            titleText={facebookLoginText}
            onPress={onSelectFacebookLogin}
            icon={<Facebook2 />}
          />
        </View>
        <View style={styles.button}>
          <PrimaryIconButton
            titleText={emailLoginText}
            onPress={onSelectEmailLogin}
            icon={<PaperPlane />}
          />
        </View>
      </View>
      <View style={styles.footer}>
        <View style={styles.footer1}>
          <Text style={styles.haveAccounText}>{haveAccountText}</Text>
          <TouchableOpacity
            style={styles.signInLink}
            onPress={onSignInLinkPress}
          >
            <Text style={styles.signInText}>{signInLinkText}</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.footer2}>
          <Text style={styles.termsText}>{termsText}</Text>
          <TouchableOpacity style={styles.termsLink} onPress={onTermsLinkPress}>
            <Text style={styles.termlsLink}>{termsLinkText}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

export default ChooseAuthentication;

const styles = StyleSheet.create({
  button: {
    paddingTop: 8,
  },
  signInLink: {
    paddingLeft: 6,
    justifyContent: "center",
    alignItems: "center",
  },
  haveAccounText: {
    fontFamily: "gilroy-medium",
    fontSize: 14,
    fontWeight: "500",
    lineHeight: 14,
  },
  signInText: {
    fontFamily: "gilroy-bold",
    fontSize: 14,
    fontWeight: "700",
    lineHeight: 14,
  },
  termlsLink: {
    fontFamily: "gilroy-bold",
    fontSize: 14,
    fontWeight: "700",
    lineHeight: 14,
  },
  termsLink: {
    paddingLeft: 6,
    justifyContent: "center",
    alignItems: "center",
  },
  termsText: {
    fontFamily: "gilroy-medium",
    fontSize: 14,
    fontWeight: "500",
    lineHeight: 14,
  },
  footer2: {
    flexDirection: "row",
    paddingVertical: 15,
  },
  footer1: {
    flexDirection: "row",
  },
  footer: {
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  actions: {
    width: "100%",
    paddingHorizontal: 20,
  },
  titleText: {
    fontSize: 24,
    fontWeight: "800",
    lineHeight: 26,
    fontFamily: "gilroy-extrabold",
    textAlign: "center",
  },
  title: {
    paddingBottom: 25,
    width: 220,
  },
  logo: {
    height: 250,
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    flex: 1,
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#F2F1EF",
  },
});
