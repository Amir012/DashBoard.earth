import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { DashboardTabParamList } from '../../tabs/types';
import WebViewScreen from 'screens/WebViewScreen';
import Learn from 'screens/Beta/Learn/Learn';
import CompostSwap from 'screens/Beta/CompostHomeScreen/CompostHomeSwap';
const DashboardStack = createStackNavigator<DashboardTabParamList>();

const LearnNavigator = ({ navigation }) => {
  return (
    <DashboardStack.Navigator initialRouteName="Learn">
      <DashboardStack.Screen
        name="Learn"
        component={Learn}
        options={{
          headerShown: false,
        }}
      />
       <DashboardStack.Screen
        name="CompostHomeDrawer"
        component={CompostSwap}
        options={{
          headerShown: false,
        }}
      />
    </DashboardStack.Navigator>
  );
};

export default LearnNavigator;