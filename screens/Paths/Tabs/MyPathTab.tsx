import Colors from 'constants/Colors';
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { ActivityIndicator, ProgressBar } from 'react-native-paper';
import { styles } from './styles';
import AttentionBell from 'assets/svg/attentionBell.svg';
import HideIcon from 'assets/svg/hideIcon.svg';
import Button from 'components/Button';
import PathFooter from '../Components/PathFooter';
import { analytics } from 'services/analytics';
import { useSegment } from 'hooks/useSegment';

import { default as ProgressImage } from 'react-native-image-progress';
import { LanguageData, LoggedInUserId, OwnerID, TrackId } from 'services/state';
import { useRecoilValue, useSetRecoilState } from 'recoil';
import { LanguageTranslation } from 'utils/LanguageData';

const MyPathTab = ({ navigation, PathData, loading }) => {
  const [data, setData] = useState();
  const { Segment } = useSegment();
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const setOwnerId = useSetRecoilState(OwnerID);
  const setTrackId = useSetRecoilState(TrackId);
  useEffect(() => {
    if (PathData) {
      setData(PathData);
    }
  }, [PathData, loading]);

  const handleFooter = () => {
    console.log('handle Footer');
  };

  const handleShow = (index, item) => {
    let emptyArray = PathData;
    emptyArray[index] = { ...item, complete: !item?.complete };
    setData([...emptyArray]);
  };

  const handleTakeAction = (item) => {
    if (!item) {
      navigation.replace('ProgramSelection');
    } else {
      analytics.track('program detail page - open', {
        $track_name: item?.localeStrings?.name,
      });
      Segment.trackWithProperties('program detail page - open', {
        $track_name: item?.localeStrings?.name,
      });
      Segment.identify(loggedInUserId);
      Segment.identifyWithTraits(loggedInUserId, {
        $track_name: item?.localeStrings?.name,
      });
      setOwnerId(item?.ownerId);
      setTrackId(item?.id);
      navigation.navigate('ProgramsDetail', {
        ownerId: item?.ownerId,
        trackId: item?.id,
        trackItem: item,
      });
    }
  };
  return (
    <SafeAreaView style={styles.myPathMain}>
      {loading ? (
        <ActivityIndicator color={Colors.newGroundGreen} size={'small'} />
      ) : (
        <ScrollView
          style={styles.myPathScroll}
          bounces={false}
          showsVerticalScrollIndicator={false}
        >
          <FlatList
            data={data}
            contentContainerStyle={{ marginTop: 8, marginBottom: 40 }}
            bounces={false}
            keyExtractor={(item: { id: string }) => item.id}
            // ListFooterComponent={<PathFooter onPress={handleFooter} />}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }: any) => (
              <TouchableOpacity
                onPress={() => handleTakeAction(item)}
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
                  <Text style={styles.morePathTitle}>
                    {item?.localeStrings?.name}{' '}
                  </Text>
                  <Text style={styles.morePathDescription} numberOfLines={2}>
                    {item?.localeStrings?.description}{' '}
                  </Text>
                </View>
                <Button
                  onPress={() => handleTakeAction(item)}
                  style={styles.morePathBtn}
                  // label={LanguageTranslation('Learn_more', language)}
                  label={'Take Action'}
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
      )}
    </SafeAreaView>
  );
};
export default MyPathTab;

//
{
  /* <FlatList
data={data}
contentContainerStyle={{ marginBottom: 16 }}
bounces={false}
keyExtractor={(item: { id: string }) => item.id}
showsVerticalScrollIndicator={false}
ListFooterComponent={<PathFooter onPress={handleFooter} />}
renderItem={({ item, index }: any) => (
  <>
    {item?.complete ? (
      <TouchableOpacity style={styles.myPathContainerOne}>
        <View
          style={{
            backgroundColor: Colors.warmNeutralGround,
            borderRadius: 10,
          }}
        >
          <Text style={styles.myPathHideTitle} numberOfLines={1}>
            {item?.localeStrings?.name}
          </Text>
          <Text style={styles.myPathHideDes} numberOfLines={1}>
            {item?.owner?.displayName}
          </Text>
        </View>
        <View style={styles.myPathHideRowView}>
          <Text style={styles.myPathCompletedText}>
            {'Completed'}
          </Text>
          <TouchableOpacity
            onPress={() => handleShow(index, item)}
            style={styles.myPathHideButtonOne}
          >
            <Text style={styles.myPathHideBtnText}>{'Show'}</Text>
            <HideIcon />
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    ) : (
      <TouchableOpacity
        onPress={() => handleTakeAction(item)}
        style={styles.myPathContainer}
      >
        <ProgressImage
          renderIndicator={() => (
            <ActivityIndicator color={Colors.boldGreenGround} />
          )}
          style={styles.myPathImg}
          borderTopLeftRadius={10}
          borderTopRightRadius={10}
          source={{ uri: item?.photo?.url }}
        />
        <Text style={styles.myPathTitle} numberOfLines={1}>
          {item?.localeStrings?.name}
        </Text>
        <View style={{ marginHorizontal: 13 }}>
           <ProgressBar
          progress={0.5}
          color={Colors.yellow}
          style={styles.myPathProgress}
        /> 
          <View style={styles.myPathSubContainer}>
            <View style={styles.myPathRowView}>
              <Text style={styles.myPathNextText} numberOfLines={1}>
                {item?.next}
              </Text>
              <AttentionBell />
            </View>
            <Button
              onPress={() => handleTakeAction(item)}
              style={styles.myPathButton}
              label={item?.CTA}
            />
          </View>
        </View>
        <TouchableOpacity
          onPress={() => handleShow(index, item)}
          style={styles.myPathHideButton}
        >
          <Text style={styles.myPathHideBtnText}>{'Hide'}</Text>
          <HideIcon />
        </TouchableOpacity>
      </TouchableOpacity>
    )}
  </>
)}
/> */
}
