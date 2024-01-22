import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';
import { RecoilRoot } from 'recoil';
import CompostHomeScreen from 'screens/Beta/CompostHomeScreen/CompostHome';
import { ApolloProvider } from '@apollo/client';
import { apiClient } from 'services/api';
import { View } from 'react-native';
import Colors from 'constants/Colors';
import CompostHeader from 'components/CompostHeader';
import MenuIconHeader from 'components/MenuIconHeader';
import SproutsHeader from 'components/SproutsHeader';
import { StoryObj } from '@storybook/react-native';

export default {
  title: 'CompostHome/Screens',
};

const Stack = createStackNavigator();

export const CompostHome:  StoryObj<typeof CompostHomeScreen>  = {
  render: () => (
    <ApolloProvider client={apiClient}>
    <NavigationContainer>
      <RecoilRoot>
        <Stack.Navigator initialRouteName="CompostHome">
          <Stack.Screen
            name="CompostHome"
            component={CompostHomeScreen}
            initialParams={{ storybook:true }}
            options={{
              headerBackground: () => <View style={{flex: 1, backgroundColor: Colors.fff_white}} />,
              headerTitleContainerStyle: {
              width: "100%",
              backgroundColor: Colors.fff_white,
            },
            headerTitle: () => (
              <CompostHeader
                leftAction={<MenuIconHeader />}
                rightAction={<SproutsHeader />}
              />
            ),
            }}
          />
        </Stack.Navigator>
      </RecoilRoot>
    </NavigationContainer>
    </ApolloProvider>
  ),
};
