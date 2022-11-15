import React, { useMemo } from 'react';
import { View, Text, FlatList } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { styles } from './styles';
import CustomBackButton from './components/CustomBackButton';
import { useRecoilState, useRecoilValue } from 'recoil';
import { LanguageData, LoggedInUserId } from 'services/state';
import { LanguageTranslation } from 'utils/LanguageData';
import Button from 'components/Button';
import YourActionCard from './components/YourActionCard';
import Colors from 'constants/Colors';
import { useQuery } from '@apollo/client';
import { SAVED_USER_ACTION } from 'modules/Auth';
import { ActivityIndicator } from 'react-native-paper';
import { useSegment } from 'hooks/useSegment';
import { analytics } from 'services/analytics';

const YouSavedScreen: React.FC<Props> = ({ navigation }) => {
  const language = useRecoilState(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const { Segment } = useSegment();
  const { data, loading } = useQuery(SAVED_USER_ACTION, {
    variables: {
      first: 100,
      offset: 0,
      userId: loggedInUserId,
    },
  });

  const items = useMemo(() => {
    if (!data) return null;
    return data?.user?.userSavedActions?.nodes;
  }, [data]);

  const handleSettingNavigation = () => {
    navigation.navigate('UserSettingScreen');
  };

  const handleItemPress = (item) => {
    analytics.track('Tapped a saved action', {
      TrackName: item?.action?.trackActions?.nodes[0]?.track?.name,
    });
    Segment?.cio?.track(loggedInUserId,{name:'Tapped a saved action', data:{
      TrackName: item?.action?.trackActions?.nodes[0]?.track?.name,
    }});
    navigation.navigate('TreeActionScreen', {
      Saved: true,
      learnMore: true,
      id: item?.action?.id,
    });
  };

  return (
    <View style={styles.yourActionMain}>
      <View style={{ backgroundColor: Colors.waterGreen, height: 44 }}></View>
      <ScrollView
        style={styles.yourActionScroll}
        bounces={false}
        showsVerticalScrollIndicator={false}
      >
        <CustomBackButton
          onPress={() => navigation.goBack()}
          onPressSetting={handleSettingNavigation}
        />
        <Text style={styles.youScreenTitle}>
          {LanguageTranslation('saved_actions', language[0])}
        </Text>
        {loading ? (
          <ActivityIndicator
            size='small'
            color={Colors.black}
            style={{ marginTop: 28 }}
          />
        ) : (
          <FlatList
            contentContainerStyle={{ marginBottom: 40, marginTop: 28 }}
            data={items}
            keyExtractor={(item: { id: string }) => item.id}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={() => (
              <Text style={styles.youScreenDes}>
                {'When you save program actions in the app, they appear here.'}
              </Text>
            )}
            ItemSeparatorComponent={() => (
              <View
                style={{
                  borderBottomWidth: 1,
                  marginHorizontal: 26,
                  borderBottomColor: Colors.primaryGround900,
                  marginTop: 20,
                }}
              />
            )}
            renderItem={({ item }: any) => (
              <YourActionCard
                data={item}
                onPress={() => handleItemPress(item)}
              />
            )}
          />
        )}
      </ScrollView>
      <Button
        onPress={() => navigation.goBack()}
        style={styles.yourActionBtn}
        label={LanguageTranslation('BACK_TO_ACCOUNT', language[0])}
      />
    </View>
  );
};
export default YouSavedScreen;
