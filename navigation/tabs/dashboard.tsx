import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { DashboardTabParamList } from './types';
import { LanguageTranslation } from 'utils/LanguageData';
import UserAvatarScreen from 'screens/UserAvatarScreen';
import AccountDeletionScreen from 'screens/Profile/AccountDeletion/AccountDeleteScreen';
import DeleteQueryScreen from 'screens/Profile/AccountDeletion/DeleteQueryScreen';
import { useRecoilState } from 'recoil';
import { LanguageData } from 'services/state';
import Colors from 'constants/Colors';
import YouScreen from 'screens/youScreen/YouScreen';
import YourActionScreen from 'screens/youScreen/YourActionScreen';
import YouSavedScreen from 'screens/youScreen/YouSavedScreen';
import UserSettingScreen from 'screens/userSettingScreen/UserSettingScreen';
import ResetPasswordScreen from 'screens/userSettingScreen/ResetPasswordScreen';
import UserAccountDetails from 'screens/userSettingScreen/UserAccountDetails';
import PathDiscoverScreen from 'screens/Paths/PathDiscoverScreen';
import PathPreviewScreen from 'screens/Paths/PathPreviewScreen';
import { ProgramsDetail } from 'screens/ProgramsDetailView';
import ActionScreen from 'screens/ActionScreen';
import DefaultCongratsScreen from 'screens/defaultScreen/defaultCongratsScreen';
import GreatJobOverlay from 'screens/defaultScreen/GreatJobOverlay';
import ProgramLeaderDashboard from 'screens/ProgramLeader/ProgramLeaderDashboard';
const DashboardStack = createStackNavigator<DashboardTabParamList>();

const DashboardNavigator = ({ navigation }) => {
  const language = useRecoilState(LanguageData);
  return (
    <DashboardStack.Navigator initialRouteName="MyDashboard">
      <DashboardStack.Screen
        name="MyDashboard"
        component={YouScreen}
        options={{
          headerShown: false,
        }}
      />
      <DashboardStack.Screen
        name="YourActionScreen"
        component={YourActionScreen}
        options={{
          headerShown: false,
        }}
      />
      <DashboardStack.Screen
        name="YouSavedScreen"
        component={YouSavedScreen}
        options={{
          headerShown: false,
        }}
      />
      <DashboardStack.Screen
        name="UserSettingScreen"
        component={UserSettingScreen}
        options={{
          headerShown: false,
        }}
      />
      <DashboardStack.Screen
        name="ResetPasswordScreen"
        component={ResetPasswordScreen}
        options={{
          headerShown: false,
        }}
      />
      <DashboardStack.Screen
        name="UserAccountDetails"
        component={UserAccountDetails}
        options={{
          headerShown: false,
        }}
      />
      <DashboardStack.Screen
        name="userAvatarScreen"
        component={UserAvatarScreen}
        options={{
          headerShown: false,
        }}
      />
      <DashboardStack.Screen
        name="AccountDeletionScreen"
        component={AccountDeletionScreen}
        options={{
          headerShown: false,
        }}
      />
      <DashboardStack.Screen
        name="DeleteQueryScreen"
        component={DeleteQueryScreen}
        options={{
          headerShown: false,
        }}
      />
      <DashboardStack.Screen
        name="PathDiscoverScreen"
        component={PathDiscoverScreen}
        options={{
          headerShown: false,
          // gestureEnabled: false,
        }}
      />
      <DashboardStack.Screen
        name="PathPreviewScreenTab"
        component={PathPreviewScreen}
        options={{
          headerShown: false,
          // gestureEnabled: false,
        }}
      />
            <DashboardStack.Screen
        name="DefaultCongratsScreen"
        component={DefaultCongratsScreen}
        options={{
          gestureEnabled: false,
          headerShown: false,
        }}
      />
      <DashboardStack.Screen
        name='GreatJobOverlay'
        component={GreatJobOverlay}
        options={{
          gestureEnabled: false,
          headerShown: false,
        }}
      />
      <DashboardStack.Screen
        name='ProgramsDetail'
        component={ProgramsDetail}
        options={{
          gestureEnabled: false,
          headerShown: false,
        }}
      />
      <DashboardStack.Screen
        name="ActionScreenNew"
        component={ActionScreen}
        options={{
          headerShown: false,
        }}
      />
      <DashboardStack.Screen
        name='ProgramsLeaderDashBoard'
        component={ProgramLeaderDashboard}
        options={{
          headerShown: false,
        }}
      />
    </DashboardStack.Navigator>
  );
};

export default DashboardNavigator;