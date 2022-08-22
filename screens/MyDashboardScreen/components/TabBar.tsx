import React, { useState, useEffect } from 'react';
import { View, TouchableOpacity, StyleProp, ViewStyle, StyleSheet } from 'react-native';
import TitleText from 'components/TitleText';
import Colors from 'constants/Colors';
import ActionsActive from 'assets/svg/actions-active.svg';
import ActionsInactive from 'assets/svg/actions-inactive.svg';
import SavedActive from 'assets/svg/saved-active.svg';
import SavedInactive from 'assets/svg/saved-inactive.svg';
import TreeActive from 'assets/svg/trees-inactive.svg';
import TreeInActive from 'assets/svg/trees-active.svg';
import { useIsFocused } from '@react-navigation/native';
import { useRecoilState, useRecoilValue, useSetRecoilState } from 'recoil';

import { LanguageData, newStateActionsTab, newStateSavedTab, userActionState } from '../../../services/state';
import { LanguageTranslation } from 'utils/LanguageData';
import { TABS } from '../constants';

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
  count = 0,
  iconActive,
  iconInactive,
  isActive,
  iconContainerStyle,
  onPress,
}) => {
  return (
    <TouchableOpacity onPress={onPress} style={styles.tab}>
      <View style={[styles.iconContainer, iconContainerStyle]}>
        {isActive ? iconActive : iconInactive}
      </View>
      <TitleText style={[styles.tabText, isActive && styles.activeText]}>
        {title ?? 'undefined'}
      </TitleText>
      <TitleText style={[styles.numbersText, isActive && styles.activeText]}>
        {count ?? 'undefined'}
      </TitleText>
    </TouchableOpacity>
  );
};

interface TabProps {
  userData?: any;
  children: (selectedTab: string) => React.ReactNode;
}

const TabBar: React.FC<TabProps> = ({ children, userData }) => {
  const SetuserActionState = useSetRecoilState(userActionState);
  const isFocused = useIsFocused();
  const [selectedTab, setSelectedTab] = useState(TABS.TREES);
  const ActionsTab = useRecoilValue(newStateActionsTab);
  const SavedActionsTab = useRecoilValue(newStateSavedTab);
  const [actionCount, setActionCount] = useState(userData?.actionsCount);
  const language = useRecoilState(LanguageData);
  const handleActionsPress = () => {
    setSelectedTab(TABS.ACTIONS);
  };
  React.useEffect(() => {
    setActionCount(userData?.actionsCount);
  }, [userData]);

  const handleSavedPress = () => {
    setSelectedTab(TABS.SAVED);
  };

  const handleTreePress = () => {
    setSelectedTab(TABS.TREES);
  };

  useEffect(() => {
    SetuserActionState(true);
    // if (SavedActionsTab) {
    //   setSelectedTab(TABS.SAVED);
    // }

    // if (isFocused) {
    //   setSelectedTab(TABS.TREES);
    // } else {
    //   setSelectedTab(TABS.ACTIONS);
    // }
  }, [isFocused]);

  useEffect(() => {
    if (ActionsTab) {
      setSelectedTab(TABS.ACTIONS);
    }
    if (SavedActionsTab) {
      setSelectedTab(TABS.SAVED);
    }
  }, []);

  return (
    <>
      <View style={styles.container}>
        <TabItem
          isActive={selectedTab === TABS.TREES}
          title={LanguageTranslation('TREES', language[0])}
          count={userData?.treeCount || 0}
          iconActive={<TreeInActive height={44} />}
          iconInactive={<TreeActive height={44} />}
          iconContainerStyle={styles.firstTab}
          onPress={handleTreePress}
        />
        <TabItem
          isActive={selectedTab === TABS.ACTIONS}
          title={LanguageTranslation('ACTIONS', language[0])}
          count={actionCount}
          iconActive={<ActionsActive height={44} />}
          iconInactive={<ActionsInactive height={44} />}
          onPress={handleActionsPress}
        />
        <TabItem
          isActive={selectedTab === TABS.SAVED}
          title={LanguageTranslation('SAVED', language[0])}
          count={userData?.savedCount || 0}
          iconActive={<SavedActive height={44} />}
          iconInactive={<SavedInactive height={44} />}
          onPress={handleSavedPress}
        />
      </View>
      {children(selectedTab)}
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingBottom: 15,
  },
  tab: {
    alignItems: 'center',
  },
  firstTab: {
    borderLeftWidth: 1,
    borderColor: Colors.dark,
  },
  iconContainer: {
    paddingHorizontal: 35,
    paddingBottom: 10,
    borderRightWidth: 1,
    borderColor: Colors.dark,
  },
  tabText: {
    fontSize: 8,
    marginTop: 10,
    color: Colors.mainlyGreen,
  },
  numbersText: {
    fontSize: 15,
    marginTop: 10,
    color: Colors.mainlyGreen,
  },
  activeText: {
    color: Colors.boldGreenGround,
  },
});

export default TabBar;
