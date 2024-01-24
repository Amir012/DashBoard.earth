import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { useRecoilState } from 'recoil';
import { LanguageData } from 'services/state';
import CompostHomeScreen from 'screens/Compost/CompostHomeScreen/CompostHome';

type DashboardNavigatorProps = {
  CompostHome: undefined;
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
    </DashboardStack.Navigator>
  );
};

export default DashboardNavigator;