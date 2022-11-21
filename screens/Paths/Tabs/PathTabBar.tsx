import React, { useState, useEffect } from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import { useRecoilState, useRecoilValue } from 'recoil';
import {
  deepLinkModal,
  LanguageData,
  LoggedInUserEmail,
  LoggedInUserId,
} from '../../../services/state';
import { styles } from './styles';
import { TABS } from '../PathConstants';
import Colors from 'constants/Colors';
import { analytics } from 'services/analytics';
import { useSegment } from 'hooks/useSegment';
import NewDot from 'assets/svg/newDot.svg';
import { LanguageTranslation } from 'utils/LanguageData';

interface TabItemProps {
  title: string;
  isActive: boolean;
  onPress: () => void;
  left: boolean;
}

const TabItem: React.FC<TabItemProps> = ({
  title,
  left,
  isActive,
  onPress,
}) => {
  return (
    <>
      {left ? (
        <TouchableOpacity
          onPress={onPress}
          style={[
            styles.tabView,
            {
              backgroundColor: isActive
                ? Colors.waterGreen
                : Colors.activeButtonColor,
              borderTopRightRadius: isActive ? 10 : 0,
            },
          ]}
        >
          <Text style={styles.tabText}>{title ?? 'undefined'}</Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          onPress={onPress}
          style={[
            styles.tabView,
            {
              flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: isActive
                ? Colors.waterGreen
                : Colors.activeButtonColor,
              borderTopLeftRadius: isActive ? 10 : 0,
            },
          ]}
        >
          <Text style={styles.tabText}>{title ?? 'undefined'}</Text>
          {/* <View style={{ marginLeft: 10 }}>
            <NewDot />
          </View> */}
        </TouchableOpacity>
      )}
    </>
  );
};

interface TabProps {
  userData?: any;
  initialPath: any;
  children: (selectedTab: string) => React.ReactNode;
}

const PathTabBar: React.FC<TabProps> = ({ navigation, children, initialPath, route }) => {
  const [selectedTab, setSelectedTab] = useState(TABS.MYPATHS);
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const loggedInUserEmail = useRecoilValue(LoggedInUserEmail);
  const deeplinkModalValue = useRecoilValue(deepLinkModal);
  const [loadingNextScreen, isDataFromPreviousScreen] = useState(true);
  const { Segment } = useSegment();
  const morePathTitle = LanguageTranslation(
    'PATHS_NAVIGATION_MORE_PATHS',
    language
  );

  const myPathTitle = LanguageTranslation(
    'PATHS_NAVIGATION_ALL_PATHS',
    language
  );

  useEffect(() => {
    if (initialPath === true) {
      handleMemberPress();
    }
  }, [])

  useEffect(() => {
    if (route?.params?.child?.trackId && deeplinkModalValue === false) {
      analytics.identify(loggedInUserId);
      analytics.track('program detail page - open', {
        $track_name: route?.params?.child?.trackName,
      });
      Segment?.cio?.track(loggedInUserId, {
        name: 'program detail page - open', data: {
          $track_name: route?.params?.child?.trackName,
        }
      });
      // Segment?.cio?.identify(loggedInUserId, {
      //   $track_name: route?.params?.child?.trackName,
      //   email: loggedInUserEmail
      // });
      navigation.navigate('ProgramsDetail', {
        ownerId: route?.params?.child?.ownerId,
        trackId: route?.params?.child?.trackId,
        trackItem: route?.params?.child?.trackItem,
        previousScreen: 'ProgramCongrats',
      });
    }
    isDataFromPreviousScreen(false);
  }, []);

  const handleMorePathPress = () => {
    setSelectedTab(TABS.MOREPATHS);
  };
  const handleMemberPress = () => {
    setSelectedTab(TABS.MYPATHS);
  };

  return (
    <>
      <View style={styles.container}>
        <TabItem
          isActive={selectedTab === TABS.MYPATHS}
          title={'MY PATHS'}
          onPress={handleMemberPress}
          left={true}
        />
        <TabItem
          isActive={selectedTab === TABS.MOREPATHS}
          title={morePathTitle ? morePathTitle : 'More Paths'}
          onPress={handleMorePathPress}
          left={false}
        />
      </View>
      {children(selectedTab)}
    </>
  );
};
export default PathTabBar;
