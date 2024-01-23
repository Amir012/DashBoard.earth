import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import CompostHomeScreen from 'screens/Beta/CompostHomeScreen/CompostHome';
import { View } from 'react-native';
import { StoryObj } from '@storybook/react-native';

export default {
  title: 'Tracking/Screens',
};

export const HomeStory:  StoryObj<typeof CompostHomeScreen>  = {
  name: 'Home (under construction)',
  render: () => (
    <View />
  ),
};
