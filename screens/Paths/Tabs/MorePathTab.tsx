import React, { useEffect } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  FlatList,
  TouchableOpacity,
  Image,
} from 'react-native';
import { styles } from './styles';
import Union from 'assets/svg/Union.svg';
import Button from 'components/Button';
import { LanguageTranslation } from 'utils/LanguageData';
import { LanguageData, LoggedInUserEmail, LoggedInUserId } from 'services/state';
import { useRecoilValue } from 'recoil';
import { ActivityIndicator } from 'react-native-paper';
import { default as ProgressImage } from 'react-native-image-progress';
import WhoCompleted from "../../../components/WhoCompleted";
import TrackPatners from "../../../components/TrackPatners";
import Colors from 'constants/Colors';
import { useSegment } from 'hooks/useSegment';
import { analytics } from 'services/analytics';
import Typography from 'constants/Typography';

const MorePathTab = ({ programList, loading, navigation, GroupsData }) => {
  const language = useRecoilValue(LanguageData);
  const subTitle = LanguageTranslation('ALL_PATHS_SUBTITLE', language);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const loggedInUserEmail = useRecoilValue(LoggedInUserEmail);
  const { Segment } = useSegment();
  const morePathTitle = LanguageTranslation('MORE_PATHS_ALL_PATHS', language);
  const morePathCheckBack = LanguageTranslation('MORE_PATHS_CHECK_BACK', language);
  let totalCount = 10;
  useEffect(() => {
    analytics.track('Visited More Paths');
    Segment?.cio?.track(loggedInUserId,{name:'Visited More Paths'});
  }, [])

  const handleNavigation = (item) => {
    analytics.track('navigation - programs preview', {
      $track_name: item?.localeStrings?.name,
    });
    Segment?.cio?.track(loggedInUserId,
      {name:'navigation - programs preview', 
      data:{
        $track_name: item?.localeStrings?.name,
      }});
    analytics.track('Visited Path Preview', {
      $track_name: item?.localeStrings?.name,
    });
    Segment?.cio?.track(loggedInUserId,
      {name:'Visited Path Preview', data:{
        $track_name: item?.localeStrings?.name,
      }});
    Segment?.cio?.identify(loggedInUserId, {
      $track_name: item?.localeStrings?.name,
      email: loggedInUserEmail
    });
    navigation.navigate('PathPreviewScreenTab', { param: item, GroupsData });
  };

  const EmptyComponent = () => {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: Colors.waterGreen,
          justifyContent: 'space-between',
        }}
      >
        <View>
          <View style={styles.morePathRowView}>
            <Text style={styles.morePathHeadingText}>
              {subTitle ? subTitle : 'WHAT’S A PATH?'}
            </Text>
            <Union />
          </View>
          <Text style={styles.emptyText}>
            {morePathTitle ? morePathTitle : `WOW! YOU’VE JOINED ALL \nOF THE PATHS AVAILABLE IN \nYOUR AREA.`}
          </Text>
          <Text style={styles.emptyTextOne}>
            {morePathCheckBack ? morePathCheckBack : `CHECK BACK TO SEE WHEN NEW PATHS ARE ADDED.`}
          </Text>
        </View>
        <Image
          style={styles.emptyImage}
          source={require('../../../assets/images/emptyPath.png')}
        />
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.morePathMain}>
      {loading ? (
        <ActivityIndicator
          style={{ justifyContent: 'center', flex: 1 }}
          color={Colors.boldGreenGround}
        />
      ) : (
        <>
          {programList?.length > 0 ? (
            <ScrollView
              style={styles.morePathScroll}
              bounces={false}
              showsVerticalScrollIndicator={false}
            >
              {/* <View style={styles.morePathRowView}>
              <Text style={styles.morePathHeadingText}>
                {subTitle ? subTitle : 'WHAT’S A PATH?'}
              </Text>
              <Union />
            </View> */}
              <FlatList
                data={programList}
                contentContainerStyle={{ marginTop: 16, marginBottom: 40 }}
                bounces={false}
                keyExtractor={(item: { id: string }) => item.id}
                // ListFooterComponent={<PathFooter onPress={handleFooter} />}
                showsVerticalScrollIndicator={false}
                renderItem={({ item }: any) => (
                  <TouchableOpacity
                    onPress={() => handleNavigation(item)}
                    style={styles.morePathMainContainer}
                  >
                    <View style={styles.morePathSubContainer}>
                      <ProgressImage
                        renderIndicator={() => (
                          <ActivityIndicator color={Colors.boldGreenGround} />
                        )}
                        style={styles.morePathImage}
                        source={{ uri: item?.photo?.url }}
                        borderTopLeftRadius={15}
                        borderTopRightRadius={15}
                      />
                      <View style={{ flexDirection: 'row', }}>
                        <View style={{ width: '70%' }}>
                          <TrackPatners
                            labelStyle={[
                              { color: Colors.boldBlue, textTransform: "capitalize" },
                              Typography.memberText,
                            ]}
                            completors={
                              item?.partnerTrue?.nodes?.map(
                                (a) => a.user
                              ) || []
                            }
                            members
                            totalCount={
                              item?.userTracks?.totalCount ??
                              "undefined"
                            }
                          />
                        </View>
                        <WhoCompleted
                          labelStyle={[
                            { color: Colors.boldBlue, textTransform: "capitalize" },
                            Typography.memberText,
                          ]}
                          completors={
                            item?.userTracks?.nodes?.map(
                              (a) => a.user
                            ) || []
                          }
                          members
                          totalCount={
                            item?.userTracks?.totalCount ??
                            "undefined"
                          }
                        />
                      </View>

                      <Text style={styles.morePathTitle}>
                        {item?.localeStrings?.name}{' '}
                      </Text>
                      {/* <Text style={[styles.actionCardSubTitleText]}>
                        {LanguageTranslation('WITH', language)}{' '}
                        {item?.owner?.displayName}
                      </Text> */}
                      <Text
                        style={styles.morePathDescription}
                        numberOfLines={3}
                      >
                        {item?.localeStrings?.description}{' '}
                      </Text>
                    </View>
                    <Button
                      onPress={() => handleNavigation(item)}
                      style={styles.morePathBtn}
                      // label={LanguageTranslation('Learn_more', language)}
                      label={'Learn More'}
                    />
                    {item?.new ? (
                      <View style={styles.morePathNewView}>
                        <Text style={styles.morePathNewtext}>new</Text>
                      </View>
                    ) : null}
                  </TouchableOpacity>
                )}
              />
            </ScrollView>
          ) : loading && programList ? null : (
            <EmptyComponent />
          )}
        </>
      )}
    </SafeAreaView>
  );
};
export default MorePathTab;
