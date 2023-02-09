import React, { useState, useEffect } from 'react';
import { View, TouchableOpacity, StyleProp, ViewStyle } from 'react-native';
import TitleText from 'components/TitleText';
import Active from 'assets/svg/ActiveLeaderTab.svg';
import InActive from 'assets/svg/InactiveLeaderTab.svg';
import { useRecoilState, useRecoilValue } from 'recoil';
import {
  LanguageData,
  LoggedInUserId,
  newStateActionsTab,
  newStateSavedTab,
} from '../../../services/state';
import { styles } from './styles';
import { LanguageTranslation } from 'utils/LanguageData';
import { TABS } from '../constants';
import Typography from 'constants/Typography';
import { countValue } from 'screens/ProgramsDetailView/ProgramRefectorFunction';
import { analytics } from 'services/analytics';
import { useSegment } from '../../../hooks/useSegment';

interface TabItemProps {
  title: string;
  count?: number;
  iconActive: React.ReactNode;
  iconInactive: React.ReactNode;
  isActive: boolean;
  iconContainerStyle?: StyleProp<ViewStyle>;
  onPress: () => void;
}

const TabItem: React.FC<TabItemProps> = ({
  title,
  count,
  iconActive,
  iconInactive,
  isActive,
  onPress,
}) => {
  return (
    <TouchableOpacity onPress={onPress} style={styles.tab}>
      <View style={[styles.iconContainer]}>
        <>{isActive ? iconActive : iconInactive}</>
        <TitleText style={[styles.numbersText, Typography.EventNumbers]}>
          {countValue(count)}
        </TitleText>
      </View>
      <TitleText style={[styles.tabText, Typography.Label]}>
        {title ?? 'undefined'}
      </TitleText>
    </TouchableOpacity>
  );
};

interface TabProps {
  userData?: any;
  children: (selectedTab: string) => React.ReactNode;
  actionData?: any;
  verifyData?: any;
  trackName?: string;
  groupName?: string
}

const ProgramTabBar: React.FC<TabProps> = ({
  children,
  userData,
  actionData,
  verifyData,
  trackName,
  groupName,
}) => {
  const { Segment } = useSegment();
  const [selectedTab, setSelectedTab] = useState(TABS.MEMBERS);
  const ActionsTab = useRecoilValue(newStateActionsTab);
  const SavedActionsTab = useRecoilValue(newStateSavedTab);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const language = useRecoilState(LanguageData);
  const [progressCount, setProgressCount] = useState();

  React.useEffect(() => {
    let dataArr: any = [];
    if (
      actionData?.group?.usersByGroupMemberEntityIdAndActorId?.nodes.length > 0
    ) {
      actionData?.group?.usersByGroupMemberEntityIdAndActorId?.nodes.map(
        (item: any) => {
          if (item?.userActions?.nodes.length > 0) {
            item?.userActions?.nodes.map((val: any) => {
              if (val?.userActionItems.nodes.length > 0) {
                val?.userActionItems.nodes.map((data: any) => {
                  dataArr.push(data);
                });
              }
            });
          }
        }
      );
    }
    setProgressCount(dataArr.length);
  }, [actionData]);

  const handler = (trackAction: string) => {
    analytics.track(trackAction, { trackName, groupName });
    Segment?.cio?.track(loggedInUserId, {
      name: trackAction, data: {
        track_name: trackName,
        group_name: groupName,
      }
    });
  };

  const handleProgressPress = () => {
    handler('local_leader_dashboard_action_list_viewed');
    setSelectedTab(TABS.PROGRESS);
  };

  const handleVerifyPress = () => {
    handler('local_leader_dashboard_verification_list_viewed');
    setSelectedTab(TABS.VERIFY);
  };

  const handleMemberPress = () => {
    handler('local_leader_dashboard_member_list_viewed');
    setSelectedTab(TABS.MEMBERS);
  };

  useEffect(() => {
    if (ActionsTab) {
      setSelectedTab(TABS.PROGRESS);
    }
    if (SavedActionsTab) {
      setSelectedTab(TABS.VERIFY);
    }
  }, []);

  return (
    <>
      <View style={styles.container}>
        <TabItem
          isActive={selectedTab === TABS.MEMBERS}
          title={LanguageTranslation('PROGRAM_MEMBERS', language[0])}
          iconActive={<Active />}
          iconInactive={<InActive />}
          count={
            userData?.group?.usersByGroupMemberEntityIdAndActorId?.totalCount
          }
          onPress={handleMemberPress}
        />
        <TabItem
          isActive={selectedTab === TABS.PROGRESS}
          title={LanguageTranslation('ACTION_IN_PROGRESS', language[0])}
          iconActive={<Active />}
          iconInactive={<InActive />}
          count={progressCount}
          onPress={handleProgressPress}
        />
        <TabItem
          isActive={selectedTab === TABS.VERIFY}
          title={LanguageTranslation('NEED_TO_VERIFY', language[0])}
          iconActive={<Active />}
          iconInactive={<InActive />}
          count={verifyData?.length}
          onPress={handleVerifyPress}
        />
      </View>
      {children(selectedTab)}
    </>
  );
};
export default ProgramTabBar;
