import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { useRecoilState } from 'recoil';
import { LanguageData } from 'services/state';
import CompostHomeScreen from 'screens/Beta/CompostHomeScreen/CompostHome';
import CompostSwap from 'screens/Beta/CompostHomeScreen/CompostHomeSwap';

type DashboardNavigatorProps = {
  CompostHome: undefined;
  CompostHomeDrawer: undefined;
};

const DashboardStack = createStackNavigator<DashboardNavigatorProps>();

const DashboardNavigator = ({ }) => {
  const language = useRecoilState(LanguageData);
  return (
    <DashboardStack.Navigator initialRouteName="CompostHome">
      <DashboardStack.Screen
        name="CompostHome"
        component={CompostHomeScreen}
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

export default DashboardNavigator;