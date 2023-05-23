import { Image, ImageBackground, StyleSheet, Text, View } from "react-native";
import React, { useState } from "react";
import HeaderLanguage from "components/HeaderLanguage";
import SelectLanguageModal from "components/SelectLanguageModal";
import Typography from "constants/Typography";
import Colors from "constants/Colors";

const SignupSocialEmail = ({ navigation }) => {
  const [languageSelection, setLanguageSelection] = useState(false);
  const handleLanguage = () => {
    setLanguageSelection(true);
  };
  return (
    <View style={{backgroundColor:Colors.background_New,flex:1}}>
      <Image
        style={{ width: "100%", position: "absolute", height: 270 }}
        source={require("../../assets/images/LongProgram.png")}
      />
      <View style={{ marginHorizontal: 26, marginTop: 60 }}>
        <HeaderLanguage
          right
          title={"DASHBOARD.EARTH"}
          onPressLangugae={handleLanguage}
        />
        <SelectLanguageModal
          Visibility={languageSelection}
          Navigation={navigation}
          onPressBack={() => {
            setLanguageSelection(false);
          }}
        />
      </View>
      <Image
        source={require("../../assets/images/DBE_Logo.png")}
        style={{
          height: 80,
          width: 80,
          justifyContent: "center",
          alignSelf: "center",
          marginTop: -20,
        }}
      />
      <View style={{marginTop:100,alignSelf:'center',paddingHorizontal:45,}}> 
        <Text style={{...Typography.HeadingLanding,textAlign:'center',color:Colors.black}}>Welcome to Dashboard.Earth</Text>
        <Text style={{...Typography.Headingsimple,textAlign:'center',color:Colors.black,marginTop:20,width:200}}>your guide to climate action in LA</Text>
      </View>
    </View>
  );
};

export default SignupSocialEmail;

const styles = StyleSheet.create({});
