import React, { memo, useState } from 'react';
import { Text, View, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
import TitleText from 'components/TitleText';
import RegularText from 'components/RegularText';
import Colors from 'constants/Colors';
import ClapInactiveIcon from 'assets/svg/clap-inactive.svg';
import ClapActiveIcon from 'assets/svg/clap.svg';
import { CREATE_ACTION_REACTION, GET_COMPLETED_ACTIONS_OF_OTHER_USERS } from 'modules/Actions';
import { useMutation, useQuery } from '@apollo/client';
import { USER_ID } from 'modules/Auth';
import { LanguageTranslation } from 'utils/LanguageData';
import { useRecoilState, useSetRecoilState } from 'recoil';
import { FromYouTab, LanguageData } from 'services/state';

interface Props {
  description: string;
  clapsCount: number;
  actionId: string;
  objectId: any;
  navigation: any;
  userActionId: string;
  time?: string;
}

const ActionItem: React.FC<Props> = ({
  userActionId,
  actionId,
  objectId,
  navigation,
  description,
  clapsCount,
  time,
}) => {
  const language = useRecoilState(LanguageData);
  const setFromYouTab = useSetRecoilState(FromYouTab);
  const [totalCount, setTotalCount] = useState(clapsCount);
  const { data: userData } = useQuery(USER_ID);
  const daysAgo = LanguageTranslation('DAYS_AGO', language[0])?.replace('(X)', '');
  const [createReaction] = useMutation(CREATE_ACTION_REACTION, {
    refetchQueries: [
      {
        query: GET_COMPLETED_ACTIONS_OF_OTHER_USERS,
        variables: {
          first: 200,
          offset: 0,
          userId: userData?.getCurrentUserId,
        },
      },
    ],
  });

  const handleClapsPress = async () => {
    createReaction({
      variables: {
        userActionId: userActionId,
        userId: userData?.getCurrentUserId,
        reacterId: userData?.getCurrentUserId,
        actionId: actionId,
      },
    });
    setTotalCount(totalCount + 1);
  };

  const handleActionPress = React.useCallback(() => {
    setFromYouTab(true);
    if (objectId) {
      navigation.navigate('TreeActionScreen', {
        objectId,
        latest: true,
        Saved: false,
        id: actionId,
      });
    } else {
      navigation.navigate('TreeActionScreen', { latest: true, Saved: false, id: actionId });
    }
  }, [actionId]);

  const timeDiffCalc = (dateFuture) => {
    let diffInMilliSeconds = Math.abs(Date.parse(time) - Date.parse(dateFuture)) / 1000;

    // calculate days
    const days = Math.floor(diffInMilliSeconds / 86400);
    diffInMilliSeconds -= days % 86400;

    // calculate hours
    const hours = Math.floor(diffInMilliSeconds / 3600) / 24;
    diffInMilliSeconds -= hours * 3600;

    // calculate minutes
    const minutes = Math.floor(diffInMilliSeconds / 60) % 60;
    diffInMilliSeconds -= minutes * 60;

    let difference = '';
    const remainingDays = Math.floor(days % 30);
    const remaingHours = Math.floor(remainingDays % 24);

    if (days > 0) {
      if (days > 30 || days === 30) {
        difference += days >= 30 ? `${Math.round(days / 30)} months ` : `${1} month `;
      }
      if (remainingDays != 0 && daysAgo) {
        difference +=
          remainingDays === 1
            ? ` ${LanguageTranslation('A_DAY_AGO', language[0])} `
            : `${remainingDays}${daysAgo}`;
      }
    } else if (hours > 1 || remainingDays < 1) {
      difference +=
        remaingHours === 0 || remaingHours === 1
          ? `${remaingHours} hour ago `
          : `${remaingHours} hours ago `;
    }
    if (hours < 1 && remainingDays < 1) {
      difference = `${LanguageTranslation('NOW', language[0])}`;
    }
    return difference;
  };

  return (
    <View style={styles.container}>
      <View style={styles.contentContainer}>
        <TouchableOpacity onPress={handleActionPress} style={styles.iconWrapper}>
          <View style={styles.textWrapper}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={styles.time}>
                {timeDiffCalc(
                  new Date().toLocaleString('en-US', { timeZone: 'America/Los_Angeles' })
                ) || 'Date not specified'}
              </Text>
            </View>
            <RegularText style={styles.descriptionText}>{description || 'undefined'}</RegularText>
          </View>
        </TouchableOpacity>
        <View>
          <TouchableOpacity disabled onPress={handleClapsPress}>
            {totalCount > 0 ? <ClapActiveIcon /> : <ClapInactiveIcon />}
          </TouchableOpacity>
          <TouchableOpacity>
            <TitleText style={styles.clapsCountText}>{`${totalCount ?? 'undefined'} `}</TitleText>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 15,
    paddingBottom: 10,
  },
  time: {
    color: 'white',
  },
  clapsCountText: {
    marginTop: 10,
    fontSize: 12,
    textTransform: 'none',
    color: Colors.warmNaturalType,
  },
  contentContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 15,
    borderRadius: 15,
    backgroundColor: Colors.boldBlue,
  },
  textWrapper: {
    width: Dimensions.get('window').width - 100,
  },
  iconWrapper: {
    alignItems: 'center',
  },
  subtitleText: {
    fontSize: 10,
    lineHeight: 0,
    color: Colors.lightGround400,
  },
  descriptionText: {
    flexShrink: 1,
    fontSize: 15,
    lineHeight: 18,
    color: Colors.mediumEMphasis,
    textTransform: 'capitalize',
    marginTop: 5,
  },
});

export default memo(ActionItem);
