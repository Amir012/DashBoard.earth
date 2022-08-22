import React, { useMemo } from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { useQuery } from '@apollo/client';
import { useNavigation } from '@react-navigation/native';
import { SAVED_USER_ACTION } from 'modules/Auth';
import { SavedItem, Placeholder } from '../components';
import { analytics } from '../../../services/analytics';
import { ActivityIndicator } from 'react-native-paper';
import Colors from 'constants/Colors';
import { LanguageTranslation } from 'utils/LanguageData';
import { useRecoilState } from 'recoil';
import { LanguageData } from 'services/state';
import { useSegment } from 'hooks/useSegment';

const SavedTab: React.FC = ({ ListEmptyComponent, userId }: any) => {
  const language = useRecoilState(LanguageData);
  const {Segment} = useSegment();
  const navigation = useNavigation();
  const { data, loading } = useQuery(SAVED_USER_ACTION, {
    variables: {
      first: 100,
      offset: 0,
      userId,
    },
  });
  React.useEffect(() => {
    analytics.track('navigation - view bookmarked actions');
    Segment.track('navigation - view bookmarked actions');
  }, []);
  const items = useMemo(() => {
    if (!data) return null;
    return data?.user?.userSavedActions?.nodes;
  }, [data]);

  const handleItemPress = (actionId: string) => {
    navigation.navigate('TreeActionScreen', { Saved: true, learnMore: true, id: actionId });
  };

  const keyExtractor = (item: any) => item?.action?.id;

  const renderItem = ({ item }: any) => {
    return <SavedItem actionData={item?.action} onPress={handleItemPress} />;
  };

  if (loading)
    return (
      <ActivityIndicator style={{ flex: 1 }} color={Colors.boldBlue} size="small" />
    );

  return (
    <FlatList
      data={items}
      keyExtractor={keyExtractor}
      renderItem={renderItem}
      ListEmptyComponent={
        ListEmptyComponent ? (
          <ListEmptyComponent />
        ) : (
          <Placeholder
            hint={LanguageTranslation('NO_SAVED_ACTIONS', language[0])}
            title={LanguageTranslation('saved_actions', language[0])}
            message={LanguageTranslation('NO_SAVED_ACTIONS_2', language[0])}
          />
        )
      }
      contentContainerStyle={styles.contentContainerStyle}
      showsVerticalScrollIndicator={false}
    />
  );
};

const styles = StyleSheet.create({
  contentContainerStyle: {
    paddingTop: 15,
  },
});

export default SavedTab;
