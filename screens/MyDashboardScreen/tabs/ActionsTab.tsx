import React from 'react';
import { StyleSheet, FlatList } from 'react-native';
import { useQuery } from '@apollo/client';
import { COMPLETED_USER_ACTION } from 'modules/Auth';
import get from 'lodash.get';
import { analytics } from 'services/analytics';
import { useSegment } from 'hooks/useSegment';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { ACCESS_TOKEN } from '../../../services/storage';
import { ActionItem, Placeholder } from '../components';
import { ActivityIndicator } from 'react-native-paper';
import Colors from 'constants/Colors';
import { LanguageTranslation } from 'utils/LanguageData';
import { useRecoilState } from 'recoil';
import { LanguageData } from 'services/state';

const ActionTab: React.FC = ({ userId, navigation }) => {
  const language = useRecoilState(LanguageData);
  const { error, data, loading } = useQuery(COMPLETED_USER_ACTION, {
    fetchPolicy: 'network-only',
    variables: {
      first: 200,
      userId,
    },
  });
  const { Segment } = useSegment();

  if (get(error, 'graphQLErrors[0].extensions.code') === 'UNAUTHENTICATED') {
    (async () => {
      await AsyncStorage.removeItem(ACCESS_TOKEN);
      navigation.navigate('SignIn');
    })();
  }

  const keyExtractor = (item: any) => item.id;

  const renderItem = ({ item }: any) => {
    return (
      <ActionItem
        description={item?.action?.localeStrings?.activityFeedText ?? item?.action?.localeStrings?.title}
        clapsCount={item?.userActionReactions?.totalCount}
        actionId={item?.action?.id}
        objectId={item?.objectId}
        userActionId={item?.id}
        navigation={navigation}
        time={item.createdAt}
      />
    );
  };

  if (loading)
    return (
      <ActivityIndicator style={{ flex: 1 }} color={Colors.boldBlue} size="small" />
    );
    else{
  return (
    <FlatList
      data={data?.user?.userActions?.nodes}
      onScrollBeginDrag={() => {
        analytics.track('community - scrolls community actions feed');
        Segment.track('community - scrolls community actions feed');
      }}
      keyExtractor={keyExtractor}
      renderItem={renderItem}
      ListEmptyComponent={
        <Placeholder
          hint={LanguageTranslation('NO_ACTIONS', language[0])}
          title={LanguageTranslation('suggestions', language[0])}
          message={LanguageTranslation('WHEN_YOU_TAKE_ACTION', language[0])}
        />
      }
      contentContainerStyle={styles.contentContainerStyle}
      showsVerticalScrollIndicator={false}
    />
  );
    }
};

const styles = StyleSheet.create({
  contentContainerStyle: {
    paddingTop: 15,
  },
});

export default ActionTab;
