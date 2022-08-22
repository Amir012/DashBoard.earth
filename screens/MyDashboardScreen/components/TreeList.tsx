import React, { memo } from 'react';
import { View, StyleSheet } from 'react-native';
import TitleText from 'components/TitleText';
import RegularText from 'components/RegularText';
import Colors from 'constants/Colors';
import ClapIcon from 'assets/svg/clap.svg';
import { LanguageTranslation } from 'utils/LanguageData';
import { useRecoilState } from 'recoil';
import { LanguageData } from 'services/state';
interface Props {
  description: string;
  clapsCount: number;
}

const TreeList: React.FC<Props> = ({ description, clapsCount }) => {
  const language = useRecoilState(LanguageData);
  return (
    <View style={styles.container}>
      <View style={styles.contentContainer}>
        <View style={styles.textWrapper}>
          <TitleText style={styles.subtitleText}>1 day ago</TitleText>
          <RegularText style={styles.descriptionText}>{description || 'undefined'}</RegularText>
        </View>
        <View style={styles.iconWrapper}>
          <ClapIcon />
          <TitleText style={styles.clapsCountText}>{`${
            clapsCount || 'undefined'
          } ${LanguageTranslation('claps', language[0])}`}</TitleText>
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
  contentContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 15,
    borderRadius: 15,
    backgroundColor: Colors.secondary,
  },
  textWrapper: {
    flex: 1,
    paddingRight: 15,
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
  clapsCountText: {
    fontSize: 10,
    lineHeight: 0,
    textTransform: 'none',
    color: Colors.touchResponsiveItems,
    marginTop: 10,
  },
});

export default memo(TreeList);
