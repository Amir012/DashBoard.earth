import React, { useEffect, useState } from 'react';
import { View, Text, Image, ImageBackground, TouchableOpacity } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { styles } from './styles';
import { useRecoilState, useRecoilValue, useSetRecoilState } from 'recoil';
import { LanguageData, LoggedInUserId, UserInfo } from 'services/state';
import { LanguageTranslation } from 'utils/LanguageData';
import NoProgramCard from './components/NoProgramCard';
import VersionTwoCard from './components/versionTwoCard';
import { useLazyQuery, useQuery } from '@apollo/client';
import { CURRENT_USER_DATA } from 'modules/Auth';
import { default as ProgressImage } from 'react-native-image-progress';
import VersionThreeCard from './components/versionThreeCard';
import { GET_ALL_USER_IMPACTS, GET_USER_ACTIONS_TOTAL_COUNT } from 'modules/Objects';
import { ActivityIndicator } from 'react-native-paper';
import Colors from 'constants/Colors';
import Setting from 'assets/svg/setting.svg';
import TitleText from 'components/TitleText';

const YouScreen: React.FC<Props> = ({ navigation, route }) => {
  const setUserInfo = useSetRecoilState(UserInfo);
  const language = useRecoilState(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const [firstLetter, setFirstLetter] = useState();
  const [secondLetter, setSecondLetter] = useState();

  const handleSettingNavigation = () => {
    navigation.navigate('UserSettingScreen');
  };

  const { data } = useQuery(CURRENT_USER_DATA);
  const [GetUserImpact, { data: UserImpacts, loading: UserImpactLoading }] = useLazyQuery(
    GET_ALL_USER_IMPACTS,
    {
      fetchPolicy: 'network-only',
    }
  );
  const [ActionTotalCount, { data: TotalCountData, loading: TotalCountLoading }] = useLazyQuery(
    GET_USER_ACTIONS_TOTAL_COUNT,
    {
      fetchPolicy: 'network-only',
    }
  );

  useEffect(() => {
    GetUserImpact({
      variables: {
        userId: loggedInUserId,
      },
    });
    ActionTotalCount({
      variables: {
        first: 100,
        offset: 0,
        userId: loggedInUserId,
      },
    });
    if (data) {
      setUserInfo(data);
    }
  }, [data]);

  useEffect(() => {
    if (data?.getCurrentUser?.displayName) {
      const array = data?.getCurrentUser?.displayName?.split(' ');
      setFirstLetter(array[0]?.charAt(0)?.toUpperCase());
      setSecondLetter(array[1]?.charAt(0)?.toUpperCase());
    }
  }, [data]);

  const handleProfilePicture = () => {
    navigation.navigate('userAvatarScreen', {
      data,
      loggedInUserId,
    });
  };
  return (
    <View style={styles.youScreenMain}>
      <TouchableOpacity style={styles.youScreenBackButton} onPress={handleSettingNavigation}>
        <Setting />
      </TouchableOpacity>
      <Text style={styles.youScreenUserName}>{`${LanguageTranslation('HEY', language[0])} ${
        data?.getCurrentUser?.displayName
      }`}</Text>
      <ImageBackground
        style={styles.youScreenBackImg}
        source={require('../../assets/images/YouBackground.png')}
      >
        <TouchableOpacity
          style={{ alignSelf: 'center', width: 90, height: 90 }}
          onPress={handleProfilePicture}
        >
          {data?.getCurrentUser?.profilePicture?.url ? (
            <ProgressImage
              renderIndicator={() => <ActivityIndicator color={Colors.boldGreenGround} />}
              resizeMode="cover"
              style={styles.youScreenUserProfile}
              borderRadius={100}
              source={{ uri: data?.getCurrentUser?.profilePicture?.url }}
            />
          ) : (
            <View style={styles.youScreenNameView}>
              <TitleText style={styles.nameTitle}>{firstLetter + secondLetter}</TitleText>
            </View>
          )}
          <Image style={styles.plusButton} source={require('../../assets/images/plusButton.png')} />
        </TouchableOpacity>
        <ScrollView style={{ marginTop: 26 }} bounces={false} showsVerticalScrollIndicator={false}>
          {TotalCountLoading ? (
            <ActivityIndicator color={Colors.boldGreenGround} />
          ) : (
            <>
              {TotalCountData?.userTracks?.totalCount === 0 &&
              TotalCountData?.user?.userSavedActions?.totalCount === 0 ? (
                <NoProgramCard
                // onPress={() => navigation.navigate('ProgramDiscoveryList')}
                />
              ) : TotalCountData?.userTracks?.totalCount > 0 &&
                TotalCountData?.user?.userSavedActions?.totalCount > 0 ? (
                <VersionThreeCard
                  impactData={UserImpacts}
                  // onPress={() => navigation.navigate('ProgramDiscoveryList')}
                  onPressSavedAction={() => navigation.navigate('YouSavedScreen')}
                  onPressAction={() => navigation.navigate('YourActionScreen')}
                />
              ) : (
                <VersionTwoCard
                  // onPress={() => navigation.navigate('ProgramDiscoveryList')}
                  onPressSavedAction={() => navigation.navigate('YouSavedScreen')}
                  onPressAction={() => navigation.navigate('YourActionScreen')}
                />
              )}
            </>
          )}
        </ScrollView>
      </ImageBackground>
    </View>
  );
};
export default YouScreen;
