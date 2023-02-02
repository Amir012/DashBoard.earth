import React from "react";
import {
  createStackNavigator,
  CardStyleInterpolators,
} from "@react-navigation/stack";
import LocalPartners from "screens/Partners/LocalPartners";
import IndividualPartner from "screens/Partners/IndividualPartner";
const PartnersStack = createStackNavigator();

function partnersNavigator({ navigation, route, ...others }) {
  return (
    <PartnersStack.Navigator
      initialRouteName="LocalPartners"
      screenOptions={{
        headerShown: false,
      }}
    >
      <PartnersStack.Screen
        name="LocalPartners"
        component={LocalPartners}
        options={{
          headerShown: false,
        }}
      />
       <PartnersStack.Screen
        name="IndividualPartner"
        component={IndividualPartner}
        options={{
          headerShown: false,
        }}
      />
    </PartnersStack.Navigator>
  );
}

export default partnersNavigator;
