import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { DashboardTabParamList } from '../../tabs/types';
import { useRecoilState } from 'recoil';
import { LanguageData } from 'services/state';
import CompostHomeScreen from 'screens/Beta/CompostHomeScreen/CompostHome';
import CompostSwap from 'screens/Beta/CompostHomeScreen/CompostHomeSwap';
const DashboardStack = createStackNavigator<DashboardTabParamList>();

const DashboardNavigator = ({ navigation }) => {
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