import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { DashboardTabParamList } from '../../tabs/types';
import { useRecoilState } from 'recoil';
import { LanguageData } from 'services/state';
import CompostHomeScreen from 'screens/Beta/CompostHomeScreen/CompostHome';
import CompostSwap from 'screens/Beta/CompostHomeScreen/CompostHomeSwap';
import Reward from 'screens/Beta/Reward/Reward';
const DashboardStack = createStackNavigator<DashboardTabParamList>();

const RewardNavigator = ({ navigation }) => {
  const language = useRecoilState(LanguageData);
  return (
    <DashboardStack.Navigator initialRouteName="Reward">
      <DashboardStack.Screen
        name="Reward"
        component={Reward}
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

export default RewardNavigator;