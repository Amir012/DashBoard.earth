import { View } from 'react-native';
import * as React from 'react';
import { TABS } from './PathConstants';
import PathTabBar from './Tabs/PathTabBar';
import MyPathTab from './Tabs/MyPathTab';
import MorePathTab from './Tabs/MorePathTab';
import { styles } from './styles';

const PathDiscoverScreen: React.FC<Props> = ({ navigation, route }) => {
  return (
    <View style={styles.main}>
      <View style={styles.background} />
      <PathTabBar>
        {(selectedTab: string) => {
          switch (selectedTab) {
            case TABS.MYPATHS:
              return <MyPathTab navigation={navigation} />;
            case TABS.MOREPATHS:
              return <MorePathTab />;
            default:
          }
        }}
      </PathTabBar>
    </View>
  );
};
export default PathDiscoverScreen;
