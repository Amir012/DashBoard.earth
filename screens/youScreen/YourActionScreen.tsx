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
import { COMPLETED_USER_ACTION } from 'modules/Auth';
import { ActivityIndicator } from 'react-native-paper';

const YourActionScreen: React.FC<Props> = ({ navigation }) => {
  const language = useRecoilState(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);

  const { data, loading } = useQuery(COMPLETED_USER_ACTION, {
    fetchPolicy: 'network-only',
    variables: {
      first: 200,
      userId: loggedInUserId,
    },
  });

  const items = useMemo(() => {
    if (!data) return null;
    return data?.user?.userActions?.nodes;
  }, [data]);

  const handleSettingNavigation = () => {
    navigation.navigate('UserSettingScreen');
  };

  const handleItemPress = (actionId: string, objectId: string) => {
    navigation.navigate('TreeActionScreen', {
      objectId,
      Saved: true,
      learnMore: true,
      id: actionId,
    });
  };

  return (
    <View style={styles.yourActionMain}>
      <View style={{ backgroundColor: Colors.secondrySkyGround, height: 44 }}></View>
      <ScrollView
        style={styles.yourActionScrollOne}
        bounces={false}
        showsVerticalScrollIndicator={false}
      >
        <CustomBackButton
          onPress={() => navigation.goBack()}
          onPressSetting={handleSettingNavigation}
        />
        <Text style={styles.youScreenTitle}>
          {LanguageTranslation('YOUR_ACTIONS', language[0])}
        </Text>
        {loading ? (
          <ActivityIndicator size="small" color={Colors.black} style={{ marginTop: 28 }} />
        ) : (
          <FlatList
            contentContainerStyle={{ marginBottom: 40, marginTop: 28 }}
            data={items}
            keyExtractor={(item: { id: string }) => item.id}
            showsVerticalScrollIndicator={false}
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
            ListEmptyComponent={() => (
              <Text style={styles.youScreenDes}>
                {'When you take program actions in the app, they appear here.'}
              </Text>
            )}
            renderItem={({ item }: any) => <YourActionCard data={item} onPress={handleItemPress} />}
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
export default YourActionScreen;
