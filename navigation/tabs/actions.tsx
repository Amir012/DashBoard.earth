import React from "react";
import {
  createStackNavigator,
  CardStyleInterpolators,
} from "@react-navigation/stack";
import ActionScreen from "screens/ActionScreen";
import { ActionsTabParamList } from "./types";
import NiceJobCongrats from "screens/defaultScreen/NiceJobQuantitative";
import NiceJobModal from "screens/defaultScreen/niceJobModal";
import CompostLogScreen from "screens/ImpactScreens/CompostLogScreen";
import CompostMoreInfo from "screens/ImpactScreens/CompostMoreInfo";
import DefaultCongratsScreen from "screens/defaultScreen/defaultCongratsScreen";
import GreatJobOverlay from "screens/defaultScreen/GreatJobOverlay";
import ActionFirstScreen from "screens/Action/ActionFirstScreen";
import Learn from "screens/Beta/Learn/Learn";
import CompostSwap from "screens/Beta/CompostHomeScreen/CompostHomeSwap";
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
        name="NiceJob"
        component={NiceJobCongrats}
        options={() => ({
          headerShown: false,
        })}
      />
      <ActionsStack.Screen
        name="DefaultCongratsScreen"
        component={DefaultCongratsScreen}
        options={{
          gestureEnabled: false,
          headerShown: false,
        }}
      />
      <ActionsStack.Screen
        name="GreatJobOverlay"
        component={GreatJobOverlay}
        options={{
          headerShown: false,
        }}
      />
      <ActionsStack.Screen
        name="CompostLogScreen"
        component={CompostLogScreen}
        options={{
          gestureEnabled: false,
          headerShown: false,
        }}
      />
      <ActionsStack.Screen
        name="CompostMoreInfo"
        component={CompostMoreInfo}
        options={{
          headerShown: false,
          cardStyleInterpolator: CardStyleInterpolators.forVerticalIOS,
        }}
      />
      <ActionsStack.Screen
        name="NiceJobModal"
        component={NiceJobModal}
        options={() => ({
          headerShown: false,
          cardStyleInterpolator: CardStyleInterpolators.forVerticalIOS,
        })}
      />
      <ActionsStack.Screen
        name="Learn"
        component={Learn}
        options={{
          headerShown: false,
        }}
      />
    </ActionsStack.Navigator>
  );
}

export default ActionsNavigator;
