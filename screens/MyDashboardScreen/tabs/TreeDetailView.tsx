import React, { useState, useCallback } from 'react';
import { View, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
import Screen from 'components/Screen';
import { Icon, Text, Thumbnail } from 'native-base';
import TitleText from 'components/TitleText';
import get from 'lodash.get';
import Colors from 'constants/Colors';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useGetUserTrackActionsQuery } from 'modules/graphql.generated';
import { ScrollView } from 'react-native-gesture-handler';
import ActionCards from '../../ActionListScreen/ActionCard';
import Markdown from 'react-native-markdown-renderer';
import Header from '../../ActionScreen/components/Header';
import { ActivityIndicator } from 'react-native-paper';
import { LanguageTranslation } from 'utils/LanguageData';
import { useRecoilState, useSetRecoilState } from 'recoil';
import { LanguageData, userActionState } from 'services/state';

export const TreeDetailScreen = ({ route }) => {
  const language = useRecoilState(LanguageData);
  const SetuserActionState = useSetRecoilState(userActionState);
  const navigation = useNavigation();
  const [, setTreeList] = useState([]);
  const [, setTreeLoading] = useState(false);
  const Actions = get(route, 'params.action');
  const treesActions = get(route, 'params.treesActions');
  const { data, loading } = useGetUserTrackActionsQuery({
    variables: { userId: get(route, 'params.userId') },
    fetchPolicy: 'network-only',
  });
  React.useEffect(() => {
    if (loading === false) {
      const list = nextActionInTrack();
      if (list) {
        setTreeList([list]);
      } else {
        setTreeList([]);
      }
      setTreeLoading(false);
    } else {
      setTreeLoading(true);
    }
  }, [loading]);

  const navigateToAction = useCallback(async (action: Action) => {
    SetuserActionState(true);
    navigation.navigate('TreeActionScreen', {
      objectId: get(route, 'params.objectId'),
      fromMap: true,
      tree: true,
      learnMore: true,
      id: action.id,
    });
  }, []);

  const nextActionInTrack = () => {
    const trackActions = data?.tracks?.nodes[0]?.trackActions?.nodes;
    // if (!trackActions) throw new Error('Track doesn\'t exist: {name: "LA Forest Challenge"}');

    const nextTrackAction = trackActions?.find((trackAction) => {
      if (!trackAction?.action) return false;
      const userActions = trackAction?.action?.userActions?.nodes;
      // return True if no userAction for this action, or if the userAction is incomplete.
      if (userActions?.length === 0) return true;
      return !userActions[userActions.length - 1]?.complete;
    });
    return nextTrackAction;
  };

  return (
    <Screen style={{ backgroundColor: Colors.warmNeutralGround }}>
      <Header right={false} onPressBack={() => navigation.goBack()} />
      <ScrollView alwaysBounceVertical={false} style={{ flex: 1 }}>
        <View style={styles.conatiner}>
          <View style={{ alignItems: 'center', justifyContent: 'center' }}>
            <TouchableOpacity
              onPress={() =>
                navigation.navigate('UpdateUserProfile', {
                  objectId: get(route, 'params.objectId'),
                  profilePicture: get(route, 'params.image'),
                })
              }
            >
              <Thumbnail
                style={styles.thumbnail}
                source={{
                  uri: get(route, 'params.image')
                    ? get(route, 'params.image')
                    : 'https://dl.airtable.com/.attachmentThumbnails/a76c7a25c278c1e1c7a95eb8fa9d7bba/d55d2bc8',
                }}
              />
              <Icon
                style={{
                  position: 'absolute',
                  top: 105,
                  left: 10,
                  marginLeft: 90,
                  color: Colors.boldBlue,
                }}
                active
                type="MaterialCommunityIcons"
                name="pencil"
              />
            </TouchableOpacity>
            <TitleText style={styles.titles}>{get(route, 'params.name')}</TitleText>
            <Text style={styles.species}>
              {LanguageTranslation('species', language[0])}
              <Text style={styles.speciesName}>{get(route, 'params.speciesName')}</Text>
            </Text>
            <Markdown style={mdStyles}>{get(route, 'params.speciesDescription')}</Markdown>

            {/* {!Actions ? (
              <>
                <Text style={styles.next}>{LanguageTranslation('up_next', language[0])}</Text>
                {loading === true ? (
                  <ActivityIndicator color={Colors.boldBlue} size="small" />
                ) : (
                  <ActionCards
                    action={{
                      callToAction: get(Actions, 'action.localeStrings.callToAction'),
                      id: get(Actions, 'action.id'),
                      ownerName: route?.params.treesActions?.owner?.displayName,
                      actionTags: get(treesActions, 'tags'),
                      photo: get(Actions, 'action.photo'),
                      title: get(Actions, 'action.localeStrings.title'),
                      timeRequired: get(Actions, 'action.timeRequired'),
                      discoveryHeader: get(Actions, 'action.localeStrings.discoveryHeader'),
                      discoveryDescription: get(
                        Actions,
                        'action.localeStrings.discoveryDescription'
                      ),
                    }}
                    onPress={() => {
                      SetuserActionState(true);
                      navigation.navigate('TreeActionScreen', {
                        id: get(Actions, 'action.id'),
                        objectId: get(route, 'params.objectId'),
                        fromMap: false,
                        tree: true,
                      });
                    }}
                    screenName={'TreeDetailView'}
                  />
                )}
              </>
            ) : (
              <Text style={styles.noAction}>No Pending Action</Text>
            )}
            {!treesActions ? (
              <>
                <TitleText style={styles.treeActions}>
                  {LanguageTranslation('Learn_more', language[0])} :
                </TitleText>
                <ActionCards
                  action={{
                    id: treesActions?.id,
                    ownerName: route?.params.treesActions?.owner?.displayName,
                    callToAction: get(treesActions, 'localeStrings.callToAction'),
                    photo: get(treesActions, 'photo'),
                    title: get(treesActions, 'localeStrings.title'),
                    timeRequired: get(treesActions, 'timeRequired'),
                    discoveryHeader: get(treesActions, 'localeStrings.discoveryHeader'),
                    discoveryDescription: get(treesActions, 'localeStrings.discoveryDescription'),
                    actionTags: get(treesActions, 'tags'),
                  }}
                  screenName={'TreeDetailView'}
                  onPress={navigateToAction}
                />
              </>
            ) : null} */}
          </View>
        </View>
      </ScrollView>
    </Screen>
  );
};

export const User = () => {
  const [userId, setUserId] = React.useState(null);

  React.useEffect(() => {
    (async () => {
      const Id: any = await AsyncStorage.getItem('USER_ID');
      setUserId(Id);
    })();
  });

  return { userId };
};

const mdStyles = StyleSheet.create({
  heading2: {
    fontSize: 15,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    color: Colors.touchResponsiveItems,
    letterSpacing: 0.5,
    marginBottom: 0,
    paddingHorizontal: 15,
  },
  heading3: {
    fontSize: 13,
    fontWeight: 'bold',
    color: Colors.touchResponsiveItems,
    letterSpacing: 0.5,
    marginBottom: 0,
    paddingHorizontal: 15,
  },
  text: {
    fontSize: 15,
    lineHeight: 19,
    color: Colors.black,
    paddingHorizontal: 15,
    marginBottom: 0, // DO NOT CHANGE THIS, it breaks the design
  },
});
const styles = StyleSheet.create({
  conatiner: {
    margin: 18,
    marginTop: 10,
    flex: 1,
    alignItems: 'center',
  },
  treeActions: {
    marginTop: 10,
    marginLeft: 15,
    marginBottom: 10,
    fontSize: 15,
    color: Colors.black,
    alignSelf: 'flex-start',
  },
  list: {
    width: '100%',
  },
  next: {
    fontWeight: 'bold',
    alignSelf: 'flex-start',
    fontSize: 15,
    marginLeft: 10,
    marginTop: 10,
    marginBottom: 20,
    color: Colors.black,
  },
  noAction: {
    fontWeight: 'bold',
    alignSelf: 'center',
    fontSize: 15,
    marginVertical: 50,
    color: Colors.white,
  },
  details: {
    alignSelf: 'center',
    paddingTop: 20,
    paddingBottom: 20,
    fontSize: 15,
    color: Colors.white,
  },
  speciesName: {
    fontSize: 15,
    color: Colors.white,
  },
  species: {
    fontWeight: 'bold',
    fontSize: 15,
    color: Colors.boldBlue,
  },
  back: {
    alignSelf: 'flex-start',
  },
  titles: {
    padding: 10,
    color: Colors.black,
  },
  thumbnail: {
    width: 134,
    height: 134,
    borderRadius: 134 / 2,
    borderWidth: 1,
    borderColor: Colors.boldBlue,
  },
  title: {
    marginTop: 13,
    padding: 10,
    fontSize: 22,
    fontWeight: 'bold',
  },
  shadowStyles: {
    borderColor: 'grey',
    marginBottom: 16,
    marginTop: 16,
    borderWidth: 0.5,
    shadowOffset: { width: 10, height: 10 },
    width: '100%',
    alignItems: 'center',
    borderRadius: 10,
    height: 284,
  },
  buttonStyles: {
    marginRight: 30,
    marginTop: 15,
    alignSelf: 'flex-end',
    width: 200,
  },
  image: {
    height: 150,
    width: Dimensions.get('window').width - 120,
    borderRadius: 10,
  },
});
