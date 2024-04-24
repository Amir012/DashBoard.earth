import React from "react";
import {
  createStackNavigator,
  CardStyleInterpolators,
} from "@react-navigation/stack";
import { ActionsTabParamList } from "./types";
import CompostMoreInfo from "screens/ImpactScreens/CompostMoreInfo";
import ActionFirstScreen from "screens/Action/ActionFirstScreen";

const ActionsStack = createStackNavigator<ActionsTabParamList>();

function ActionsNavigator({ navigation, route, ...others }) {
  return (
    <ActionsStack.Navigator
      initialRouteName="ActionFirstScreen"
      screenOptions={{
        headerShown: false,
      }}
    >
      <ActionsStack.Screen
        name="ActionFirstScreen"
        component={ActionFirstScreen}
        options={{}}
      />
      <ActionsStack.Screen
        name="CompostMoreInfo"
        component={CompostMoreInfo}
        options={{
          headerShown: false,
          cardStyleInterpolator: CardStyleInterpolators.forVerticalIOS,
        }}
      />
    </ActionsStack.Navigator>
  );
}

export default ActionsNavigator;
