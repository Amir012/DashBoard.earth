import AsyncStorage from '@react-native-async-storage/async-storage';
import React from 'react';
import {
  View,
  Image,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Dimensions,
  Platform,
} from 'react-native';
// import Swiper from 'react-native-swiper';
import { ActivityIndicator } from 'react-native-paper';

import { useQuery } from '@apollo/client';
import { useNavigation } from '@react-navigation/native';
import get from 'lodash.get';
import { analytics } from 'services/analytics';
import { useSegment } from 'hooks/useSegment';
import TitleText from '../../../components/TitleText';
import { OBJECT_LIST, AllUsersImpact } from '../../../modules/Objects';
import TreesActive from '../../../assets/svg/trees-active.svg';
import Colors from 'constants/Colors';
import { LanguageTranslation } from 'utils/LanguageData';
import { useRecoilState } from 'recoil';
import { LanguageData } from 'services/state';
import { Placeholder } from '../components';

export const TreesList = ({ Segment, userId }) => {
  const language = useRecoilState(LanguageData);
  const navigation = useNavigation();
  const [list, setList] = React.useState([]);
  const [treesActions, setTreesActions] = React.useState([]);
  const [ImpactsList, setImpactsList] = React.useState([]);

  const { data, loading } = useQuery(OBJECT_LIST, {
    variables: {
      userId,
    },
    fetchPolicy: 'no-cache',
  });
  const { data: Data, loading: Loading } = useQuery(AllUsersImpact, {
    variables: {
      userId,
    },
    fetchPolicy: 'no-cache',
  });
  React.useEffect(() => {
    analytics.track('navigation - view trees tab', {
      '# trees created': get(data, 'objects.totalCount'),
    });
    Segment.trackWithProperties('navigation - view trees tab', {
      '# trees created': get(data, 'objects.totalCount'),
    });
  }, []);
  React.useEffect(() => {
    if (loading === false && data) {
      const filteredTreeList = TreesActionsList(
        data?.actions?.nodes,
        data?.userActions?.nodes
      );
      setTreesActions(filteredTreeList);
      setList(get(data, 'objects.nodes'));
    }
  }, [data, loading]);

  React.useEffect(() => {
    if (Loading === false && Data) {
      let duplicate = [];
      duplicate = [...get(Data, 'objects.nodes[0].type.impacts.nodes')];
      get(Data, 'objects.nodes[0].type.impacts.nodes').map(
        (item: any, index: any) => {
          duplicate.push(item);
        }
      );
      setImpactsList([...duplicate]);
    }
  }, [Data, Loading]);

  const TreesActionsList = (filteredList, userActionsList) => {
    if (userActionsList?.length > 0 && filteredList) {
      const results = filteredList.filter((Action) =>
        userActionsList?.every(({ action }) => action?.id !== Action.id)
      );
      return results.filter(
        ({ tags }) => tags != null && tags.includes('trees')
      );
    }
    return filteredList;
  };

  const ImpactsModule = ({
    AllUsers,
    impactUnitValue,
    impactUnit,
    name,
    perUnit,
    ...others
  }) => (
    <View style={styles.impactContainershadow}>
      <TitleText style={styles.impactStyles}>
        {AllUsers
          ? `${LanguageTranslation('YOUR_COMMUNITYS', language[0])}  ${get(
              Data,
              'objects.totalCount'
            )} ${LanguageTranslation('trees', language[0])} `
          : `${LanguageTranslation('YOUR', language[0])} ${
              get(data, 'objects.totalCount') > 1
                ? `${get(data, 'objects.totalCount')} ${LanguageTranslation(
                    'trees',
                    language[0]
                  )}`
                : `${LanguageTranslation('TREE', language[0])}`
            }`}
      </TitleText>

      <View style={styles.impactShadow}>
        <View style={styles.impactsContainer}>
          <View style={styles.column}>
            <TitleText style={styles.impactName}>
              {AllUsers ? name || 'undefined' : name || 'undefined'}
            </TitleText>
            <TitleText style={styles.impactDescription}>
              <TitleText style={styles.impactDescriptions}>
                {AllUsers
                  ? `${(
                      impactUnitValue * get(Data, 'objects.totalCount')
                    ).toFixed(2)} ${impactUnit?.name} ${perUnit?.name}`
                  : `${(
                      impactUnitValue * get(data, 'objects.totalCount')
                    ).toFixed(2)} ${impactUnit?.name} ${perUnit?.name}`}
              </TitleText>
            </TitleText>
          </View>
        </View>
      </View>
    </View>
  );

  const keyExtractor = (item: { id: string }) => item.id;

  const renderItem = ({
    item,
  }: {
    item: {
      name: '';
      objectAttributes: {
        nodes: [{ id: ''; data: any; image: ''; text: ''; description: '' }];
      };
    };
  }) => {
    let object: any;
    let index = 0;
    if (item?.userActions?.nodes?.length === 0) {
      object = data?.tracks?.nodes[0]?.trackActions?.nodes[index];
    } else {
      get(item, 'userActions.nodes').map(({ action }) => {
        index = data?.tracks?.nodes[0]?.trackActions?.nodes?.findIndex(
          ({ trackOrder }) =>
            trackOrder === action?.trackActions?.nodes[0]?.trackOrder
        );
        if (data?.tracks?.nodes[0]?.trackActions?.nodes.length > index) {
          object = data?.tracks?.nodes[0]?.trackActions?.nodes[index + 1];
        } else {
          object = null;
        }
      });
    }

    return (
      <TouchableOpacity
        style={styles.button}
        disabled={true}
        onPress={() => {
          analytics.track('navigation - tree detail page', {
            '# trees': get(item, 'name'),
          });
          navigation.navigate('TreeDetailView', {
            userId,
            description: get(item, 'description'),
            name: get(item, 'name'),
            objectId: get(item, 'id'),
            action: object,
            treesActions: treesActions?.length > 0 ? treesActions[0] : null,
            speciesDescription: item?.description,
            speciesName: get(item, 'objectAttributes.nodes[0].text'),
            image: get(item, 'photo.url')
              ? get(item, 'photo.url')
              : 'https://dl.airtable.com/.attachmentThumbnails/a76c7a25c278c1e1c7a95eb8fa9d7bba/d55d2bc8',
          });
        }}
      >
        <View style={styles.shadowss}>
          <View style={styles.row}>
            <View style={styles.shadowStyles}>
              <Image
                style={styles.image}
                source={{
                  uri: get(item, 'photo.url'),
                }}
              />
            </View>
            <View style={styles.column}>
              <TitleText numberOfLines={1} style={styles.font}>
                {get(item, 'name')}
              </TitleText>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  };
  if (loading === true) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator color={Colors.boldBlue} size='small' />
      </View>
    );
  }
  const ListHeaderComponent = () => (
    <>
      {list.length > 0 && get(data, 'objects.totalCount') > 0 ? (
        <>
          <TitleText
            style={{
              paddingTop: 8,
              paddingBottom: 8,
              paddingLeft: 25,
              fontSize: 16,
              color: Colors.black,
            }}
          >
            {LanguageTranslation('IMPACT', language[0])}
          </TitleText>
          {/* <Swiper
            onIndexChanged={(index) => {
              analytics.track('impact - swipe', { title: ImpactsList[index]?.name });
            }}
            activeDotColor={Colors.boldGreenGround}
            height="100%"
          >
            {Data ? (
              ImpactsList.map((item: any, index: any) => {
                return (
                  <ImpactsModule
                    key={index}
                    AllUsers={index < ImpactsList.length / 2 ? false : true}
                    {...item}
                  />
                );
              })
            ) : (
              <ActivityIndicator color={Colors.boldBlue} />
            )}
          </Swiper> */}
        </>
      ) : null}
    </>
  );

  return (
    <>
      <FlatList
        ListHeaderComponent={ListHeaderComponent}
        data={list}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        ListEmptyComponent={
          <Placeholder
            hint={`you haven't create any tree yet`}
            title={`create tree`}
            message={'when you create a tree for later we will keep it for you'}
          />
        }
        extraData={list}
        showsVerticalScrollIndicator={false}
      />
    </>
  );
};

const styles = StyleSheet.create({
  items: {
    alignSelf: 'center',
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyStyate: {
    marginLeft: 20,
    fontSize: 15,
    color: Colors.warmNaturalType,
  },
  impactName: {
    fontSize: 15,
    color: Colors.mainlyGreen,
  },
  impactsContainer: {
    flexDirection: 'row',
  },

  impactDescription: {
    fontSize: 17,
    color: Colors.boldGreenGround,
    textTransform: 'lowercase',
    marginTop: 5,
    paddingLeft: 3,
  },

  impactDescriptions: {
    marginLeft: 20,
    fontSize: 17,
    flexWrap: 'wrap',
    color: Colors.boldGreenGround,
    textTransform: 'lowercase',
    marginTop: 5,
    paddingLeft: 6,
  },

  impactStyles: {
    marginTop: 5,
    marginBottom: 5,
    fontSize: 15,
    color: Colors.warmNaturalType,
  },
  trackName: {
    color: Colors.white,
    fontSize: 25,
    fontWeight: 'bold',
    marginBottom: 5,
    marginTop: 5,
    alignSelf: 'center',
  },
  shadowStyles: {
    borderColor: 'grey',
    margin: 16,
    borderWidth: 0.5,
    shadowOffset: { width: 10, height: 10 },
    backgroundColor: 'transparent',
    width: 65,
    borderRadius: 10,
    height: 65,
  },
  color: {
    color: Colors.lightGround400,
    fontSize: 12,
    marginRight: 2,
  },
  column: {
    justifyContent: 'space-around',
    flexDirection: 'column',
    width: Dimensions.get('window').width - 160,
  },
  row: {
    flexDirection: 'row',
  },
  button: {
    backgroundColor: 'transparent',
  },
  shadowss: {
    borderColor: 'grey',
    backgroundColor: Colors.boldBlue,
    marginTop: 10,
    margin: 12,
    padding: 5,
    borderWidth: 0.5,
    alignSelf: 'center',
    shadowOffset: { width: 10, height: 10 },
    borderRadius: 10,
  },
  impactContainershadow: {
    borderColor: 'grey',
    backgroundColor: Colors.boldBlue,
    marginTop: 10,
    width:
      Platform.OS === 'android' ? Dimensions.get('window').width - 20 : '88%',
    padding: 15,
    margin: 10,
    borderWidth: 0.5,
    marginBottom: 50,
    alignSelf: 'center',
    shadowOffset: { width: 10, height: 10 },
    borderRadius: 10,
  },
  impactShadow: {
    borderColor: 'grey',
    backgroundColor: Colors.warmNeutralGround,
    width:
      Platform.OS === 'android' ? Dimensions.get('window').width - 60 : '100%',
    padding: 20,
    borderWidth: 0.5,
    shadowOffset: { width: 20, height: 10 },
    borderRadius: 10,
  },
  font: {
    justifyContent: 'space-around',
    flexDirection: 'column',
    fontSize: 20,
    textTransform: 'none',
  },
  image: {
    height: 65,
    width: 65,
    borderRadius: 10,
  },
});

export const TreesTab = ({ route }) => {
  const [userId, setUserId] = React.useState(null);
  const { Segment } = useSegment();

  React.useEffect(() => {
    (async () => {
      const Id: any = await AsyncStorage.getItem('USER_ID');
      setUserId(Id);
    })();
  });

  React.useEffect(() => {
    analytics.track('navigation - trees home page');
    Segment.track('navigation - trees home page');
  }, []);
  if (userId) {
    return (
      <TreesList
        refresh={get('route.params.refresh')}
        userId={userId}
        Segment={Segment}
      />
    );
  }
  return null;
};
