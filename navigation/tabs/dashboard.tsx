import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import MyDashboardScreen from 'screens/MyDashboardScreen';
import { TreeDetailScreen } from 'screens/MyDashboardScreen/tabs/TreeDetailView';
import { DashboardTabParamList } from './types';
import { LanguageTranslation } from 'utils/LanguageData';
import { ProfileSettings } from 'screens/Profile';
import UserAvatarScreen from 'screens/UserAvatarScreen';
import AccountDeletionScreen from 'screens/Profile/AccountDeletion/AccountDeleteScreen';
import DeleteQueryScreen from 'screens/Profile/AccountDeletion/DeleteQueryScreen';
import { useRecoilState } from 'recoil';
import { LanguageData } from 'services/state';
import Colors from 'constants/Colors';
import YouScreen from 'screens/youScreen/YouScreen';
import YourActionScreen from 'screens/youScreen/YourActionScreen';
import YouSavedScreen from 'screens/youScreen/YouSavedScreen';
// import UserSettingScreen from 'screens/userSettingScreen/UserSettingScreen';
import ResetPasswordScreen from 'screens/userSettingScreen/ResetPasswordScreen';
import UserAccountDetails from 'screens/userSettingScreen/UserAccountDetails';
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
      {/* <DashboardStack.Screen
        name="MyDashboard"
        component={MyDashboardScreen}
        options={{
          headerShown: false,
        }}
      /> */}
      {/* <DashboardStack.Screen
        name="UserSettingScreen"
        component={UserSettingScreen}
        options={{
          headerShown: false,
        }}
      /> */}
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
        name="TreeDetailView"
        component={TreeDetailScreen}
        options={{
          headerShown: false,
        }}
      />
      <DashboardStack.Screen
        name="Settings"
        component={ProfileSettings}
        options={{
          headerShown: false,
          headerBackTitleVisible: false,
          headerTintColor: Colors.black,
          headerStyle: {
            backgroundColor: Colors.lightGreen,
          },
          title: `${LanguageTranslation('SETTINGS', language[0])}`,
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
    </DashboardStack.Navigator>
  );
};

export default DashboardNavigator;
