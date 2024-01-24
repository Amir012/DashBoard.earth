import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { DashboardTabParamList } from '../../tabs/types';
import { useRecoilState } from 'recoil';
import { LanguageData } from 'services/state';
import CompostHomeScreen from 'screens/Compost/CompostHomeScreen/CompostHome';
import CompostSwap from 'screens/Compost/CompostHomeScreen/CompostHomeSwap';
import Reward from 'screens/Compost/Reward/Reward';
const DashboardStack = createStackNavigator<DashboardTabParamList>();

const RewardNavigator = ({ navigation }) => {
  const language = useRecoilState(LanguageData);
  return (
    <DashboardStack.Navigator initialRouteName="RewardScreen">
      <DashboardStack.Screen
        name="RewardScreen"
        component={Reward}
        options={{
          headerShown: false,
        }}
      />
    </DashboardStack.Navigator>
  );
};

export default RewardNavigator;