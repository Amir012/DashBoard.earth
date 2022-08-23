import React, { useCallback, useMemo } from 'react';
import { View, TouchableOpacity } from 'react-native';
import TitleText from 'components/TitleText';
import RegularText from 'components/RegularText';
import Colors from 'constants/Colors';
import { Action } from 'modules/Actions';
import { hyphenateSync as hyphenate } from 'hyphen/en';
import { ActivityIndicator } from 'react-native-paper';
import Typography from 'constants/Typography';
import Duration from 'components/Duration';
import Time from 'assets/svg/clockBoldBlue.svg';
import BellIconBackGround from 'assets/svg/VectorbellIcon.svg';
import { styles } from '../styles';
import moment from 'moment';
import BellIcon from 'assets/svg/BellIcon.svg';
import AttentionBellIcon from 'assets/svg/AttentionBellIcon.svg';

interface Props {
  action: Action;
  onPress(action: Action): void;
  disabled: boolean;
  goals: object;
  trackActions: any;
  BackgroundColor: any;
  trackTitle: string;
}

const ProgramRecurringCard: React.FC<Props> = ({
  TreesData,
  action,
  onPress,
  disabled,
}) => {
  let { title, discoveryDescription } = action;
  title = action?.localeStrings?.title;
  discoveryDescription = action?.localeStrings?.discoveryDescription;

  const handlePress = useCallback(() => {
    onPress(action);
  }, []);

  const hyphenatedTitle = useMemo(() => hyphenate(title), [title]);

  const hyphenatedDescription = useMemo(
    () => hyphenate(discoveryDescription),
    [discoveryDescription]
  );

  const getRecurringDay = (action, TreesData) => {
    let actionDay = 'Today';
    const dataIs = TreesData?.userActions?.nodes?.find(
      (value) => action?.id === value?.action?.id
    );
    if (dataIs) {
      actionDay = dateDisplaying(
        dataIs?.updatedAt,
        dataIs?.action?.recurringInterval?.days,
        dataIs?.action?.title
      );
    } else {
      actionDay = dateDisplaying(
        action?.createdAt,
        action?.recurringInterval?.days,
        action?.title
      );
    }
    return actionDay;
  };

  const dateDisplaying = (dateIs, intervalDate, title) => {
    let display = 'Today';
    let start = moment(dateIs).format('YYYY-MM-DD');
    let end = moment();
    let days = end.diff(start, 'days');
    let interval = intervalDate - days;
    if (interval > 0) {
      display = moment().add(interval, 'days').format('MMM DD');
    }
    if (moment().add(interval, 'days') < moment()) {
      display = 'Now';
    }
    return display;
  };

  return (
    <TouchableOpacity
      disabled={disabled}
      onPress={handlePress}
      style={[styles.RecurringContainer]}
    >
      <View style={styles.RecurringsubContainer}>
        <View style={{ width: '100%' }}>
          <View style={styles.RecurringImageBackground}>
            <View
              style={[
                styles.RecurringImageBackground,
                { position: 'absolute', justifyContent: 'center' },
              ]}
            >
              <ActivityIndicator
                color={Colors.warmNeutralGround}
                size='small'
              />
            </View>
            <View style={{ flexDirection: 'row' }}>
              <View
                style={{ width: '35%', height: 136, justifyContent: 'center' }}
              >
                <BellIconBackGround
                  style={{ position: 'absolute', top: 0, left: -2 }}
                />
                {['Today', 'Now'].includes(
                  getRecurringDay(action, TreesData)
                ) ? (
                  <AttentionBellIcon style={{ alignSelf: 'center' }} />
                ) : (
                  <BellIcon style={{ alignSelf: 'center' }} />
                )}
              </View>
              <View
                style={{
                  marginVertical: 30,
                  width: '65%',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <TitleText style={[styles.headerTitle]} numberOfLines={1}>
                  {'ONGOING CARE'}
                </TitleText>
                <TitleText
                  style={[styles.RecurringHeaderDate]}
                  numberOfLines={2}
                >
                  {getRecurringDay(action, TreesData)}
                </TitleText>
              </View>
            </View>
          </View>
          <View style={styles.top}>
            {action?.timeRequired === null ||
            (action?.timeRequired?.hours === 0 &&
              action?.timeRequired?.minutes === 0) ? null : (
              <Duration
                icon={<Time />}
                textStyle={{
                  color: Colors.techNotes,
                  fontSize: 10,
                  fontFamily: 'karla-bold',
                  lineHeight: 16,
                }}
                duration={action?.timeRequired ?? 'undefined'}
              />
            )}
          </View>
          <View style={{ paddingHorizontal: 16, height: 110 }}>
            <TitleText
              style={[styles.RecurringTitle, Typography.HeadingSmall]}
              numberOfLines={2}
            >
              {hyphenatedTitle || 'undefined'}
            </TitleText>
            <RegularText
              style={[styles.RecurringDescription, Typography.Bodyregular]}
              numberOfLines={3}
            >
              {discoveryDescription ? hyphenatedDescription : 'undefined'}
            </RegularText>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default ProgramRecurringCard;
