import React, { useMemo } from 'react';
import { StyleSheet } from 'react-native';
import { useQuery } from '@apollo/client';
import { CURRENT_USER_DATA_AND_TREES } from 'modules/Auth/queries';
import Screen from 'components/Screen';
import AsyncStorage from '@react-native-async-storage/async-storage';
import get from 'lodash.get';
import { Header, TabBar } from './components';
import { TreesTab, ActionsTab, SavedTab } from './tabs';
import { TABS } from './constants';
import Colors from 'constants/Colors';

export const TabsList: React.FC = ({ navigation, route, userId }: any) => {
  const { data } = useQuery(CURRENT_USER_DATA_AND_TREES, {
    variables: { userId },
    fetchPolicy: 'network-only',
  });

  const userData = useMemo(() => {
    if (!data) return null;
    const { displayName, profilePicture, userActions, userSavedActions } = data.user;

    return {
      displayName,
      profilePicture,
      treeCount: get(data, 'objects.totalCount'),
      actionsCount: get(userActions, 'totalCount'),
      savedCount: get(userSavedActions, 'totalCount'),
    };
  }, [data]);

  return (
    <Screen style={styles.container}>
      <Header userId={userId} userData={userData} />
      <TabBar userData={userData}>
        {(selectedTab: string) => {
          switch (selectedTab) {
            case TABS.TREES:
              return <TreesTab userData={userData} route={route} />;
            case TABS.ACTIONS:
              return <ActionsTab userId={userId} navigation={navigation} />;
            case TABS.SAVED:
              return <SavedTab userId={userId} navigation={navigation} />;
            default:
          }
        }}
      </TabBar>
    </Screen>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.warmNeutralGround,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 25,
    paddingHorizontal: 25,
  },
});

const MyDashboardScreen = (props) => {
  const [userId, setUserId] = React.useState(null);

  React.useEffect(() => {
    (async () => {
      const Id: any = await AsyncStorage.getItem('USER_ID');
      if (Id) {
        setUserId(Id);
      }
    })();
  }, [userId]);

  return <TabsList userId={userId} {...props} />;
};

export default MyDashboardScreen;
