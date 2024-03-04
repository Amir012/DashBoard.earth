import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { useRecoilState } from 'recoil';
import { LanguageData } from 'services/state';
import TrackingHomeScreen from 'screens/Tracking/HomeScreen/TrackingHome';

type DashboardNavigatorProps = {
  TrackingHome: undefined;
};

const DashboardStack = createStackNavigator<DashboardNavigatorProps>();

const DashboardNavigator = ({ }) => {
  const language = useRecoilState(LanguageData);
  return (
    <DashboardStack.Navigator initialRouteName="TrackingHome">
      <DashboardStack.Screen
        name="TrackingHome"
        component={TrackingHomeScreen}
        options={{
          headerShown: false,
        }}
      />
    </DashboardStack.Navigator>
  );
};

export default DashboardNavigator;