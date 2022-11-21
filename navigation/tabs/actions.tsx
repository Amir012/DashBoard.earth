import React, { useEffect } from 'react';
import {
  createStackNavigator,
  CardStyleInterpolators,
} from '@react-navigation/stack';
import ActionScreen from 'screens/ActionScreen';
import { ActionsTabParamList } from './types';
import { useSegment } from '../../hooks/useSegment';
import { analytics } from 'services/analytics';
import { ProgramsDetail } from '../../screens/ProgramsDetailView';
import FormActionScreen from '../../screens/FormActionScreen';

import YardTreeHome from 'screens/ActionScreen/YardTreeFlow/YardTreeHomeScreen';
import { useIsFocused } from '@react-navigation/native';
import NiceJobCongrats from 'screens/MapScreen/components/WellDoneOverlay/NiceJobQuantitative';
import NiceJobModal from 'screens/MapScreen/components/WellDoneOverlay/niceJobModal';
import ProgramDiscoverScreen from 'screens/Program/ProgramDiscoverScreen';
import ProgramLeaderDashboard from 'screens/ProgramLeader/ProgramLeaderDashboard';
import LeaderActionResponse from 'screens/ProgramLeader/LeaderActionResponse';
import CompostLogScreen from 'screens/ImpactScreens/CompostLogScreen';
import CompostMoreInfo from 'screens/ImpactScreens/CompostMoreInfo';
import DefaultCongratsScreen from 'screens/defaultScreen/defaultCongratsScreen';
import GreatJobOverlay from 'screens/MapScreen/components/WellDoneOverlay/GreatJobOverlay';
import YardCongratsScreen from 'screens/ActionScreen/YardTreeFlow/YardCongratsScreen';
import PathDiscoverScreen from 'screens/Paths/PathDiscoverScreen';
import ProgramDetailsScreen from 'screens/Program/components/ProgramDetailsScreen';
import PathPreviewScreen from 'screens/Paths/PathPreviewScreen';
import AsyncStorage from "@react-native-async-storage/async-storage";

const ActionsStack = createStackNavigator<ActionsTabParamList>();

function ActionsNavigator({ navigation, route, ...others }) {
  const { Segment } = useSegment();
  const isFocused = useIsFocused();

  useEffect(() => {
    if (isFocused) {
      analytics.track('navigation - discover');
      (async () => {
        const userId: any = await AsyncStorage.getItem("USER_ID");
        Segment?.cio?.track(userId,{name:'navigation - discover'});
      })();
    }
  }, [isFocused]);

  return (
    <ActionsStack.Navigator
      initialRouteName='ProgramDiscoveryList'
      screenOptions={{
        headerShown: false,
      }}
    >
      <ActionsStack.Screen name='ProgramDiscoveryList'>
        {(props) => (
          <PathDiscoverScreen
            {...props}
            route={route}
            navigation={navigation}
          />
        )}
      </ActionsStack.Screen>

      <ActionsStack.Screen
        name='FormActionScreen'
        component={FormActionScreen}
        options={{
          headerShown: false,
        }}
      />
      <ActionsStack.Screen
        name='YardCongratsScreen'
        component={YardCongratsScreen}
        options={{
          gestureEnabled: false,
          headerShown: false,
        }}
      />
      <ActionsStack.Screen
        name='TrackDetailScreen'
        component={ProgramDetailsScreen}
        options={{
          gestureEnabled: false,
          headerShown: false,
        }}
      />
      <ActionsStack.Screen
        name='PathPreviewScreenTab'
        component={PathPreviewScreen}
        options={{
          headerShown: false,
          gestureEnabled: false,
        }}
      />
      <ActionsStack.Screen
        name='NiceJob'
        component={NiceJobCongrats}
        options={() => ({
          headerShown: false,
        })}
      />
      <ActionsStack.Screen
        name='GreatJobOverlay'
        component={GreatJobOverlay}
        options={{
          headerShown: false,
        }}
      />
      <ActionsStack.Screen
        name='CompostLogScreen'
        component={CompostLogScreen}
        options={{
          gestureEnabled: false,
          headerShown: false,
        }}
      />
      <ActionsStack.Screen
        name='DefaultCongratsScreen'
        component={DefaultCongratsScreen}
        options={{
          gestureEnabled: false,
          headerShown: false,
        }}
      />
      <ActionsStack.Screen
        name='CompostMoreInfo'
        component={CompostMoreInfo}
        options={{
          headerShown: false,
          cardStyleInterpolator: CardStyleInterpolators.forVerticalIOS,
        }}
      />
      <ActionsStack.Screen
        name='YardTreeHomeScreen'
        component={YardTreeHome}
        options={{
          headerShown: false,
          gestureEnabled: false,
        }}
      />

      <ActionsStack.Screen
        name='NiceJobModal'
        component={NiceJobModal}
        options={() => ({
          headerShown: false,
          cardStyleInterpolator: CardStyleInterpolators.forVerticalIOS,
        })}
      />
      <ActionsStack.Screen
        name='ActionScreen'
        component={ActionScreen}
        options={() => ({
          headerShown: false,
        })}
      />
      <ActionsStack.Screen
        name='ProgramsDetail'
        component={ProgramsDetail}
        options={{
          gestureEnabled: false,
          headerShown: false,
        }}
      />
      <ActionsStack.Screen
        name='ProgramsLeaderDashBoard'
        component={ProgramLeaderDashboard}
        options={{
          headerShown: false,
        }}
      />
      <ActionsStack.Screen
        name='LeaderActionResponse'
        component={LeaderActionResponse}
        options={{
          headerShown: false,
          gestureEnabled: false,
        }}
      />
    </ActionsStack.Navigator>
  );
}

export default ActionsNavigator;
