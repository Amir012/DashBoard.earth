import React, { useEffect, useState } from "react";
import { View } from "react-native";
import Colors from "constants/Colors";
import { fetchUpdateAsync, reloadAsync } from "expo-updates";
import { ProgressBar } from "react-native-paper";
import { Image } from "react-native";

const AppAutoUpdateScreen = () => {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => {
      if (progress < 1) {
        setProgress((prevProgress) => prevProgress + 0.1);
      } else {
        clearInterval(timer);
      }
    }, 1000);
    return () => {
      clearInterval(timer);
    };
  }, []);

  useEffect(()=> {
    Updates();
  },[])

  const Updates = async () => {
    try {
      await fetchUpdateAsync();
      await reloadAsync();
    } catch (e) {
      await reloadAsync();
    }
  };

  return (
    <View style={{flex:1,backgroundColor:Colors.warmNeutralGround}}>
      <View style={{flex:1,alignSelf:'center',justifyContent:'center'}}>
        <Image source={require('../../assets/images/icons.png')} style={{height:150,width:150,borderRadius:30}}/>
        
      </View>
      <View style={{position:'absolute',bottom:'10%',start:'25%' }}>
      <ProgressBar
        progress={progress}
        color={Colors.BottomGreen} // You can change the color as needed
        style={{ width: 200,height:10,borderRadius:10,borderColor:'black' }}
      />
    </View>
    </View>
  );
};

export default AppAutoUpdateScreen;
