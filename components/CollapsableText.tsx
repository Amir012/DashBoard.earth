import React, { useCallback, useState } from 'react';
import { StyleProp, StyleSheet, TextStyle } from 'react-native';
import Colors from 'constants/Colors';
import RegularText from 'components/RegularText';

interface Props {
  style?: StyleProp<TextStyle>;
  text: string;
  collapsedLength?: number;
  expanded?: boolean;
}

const CollapsableText: React.FC<Props> = ({ text, collapsedLength = 100, style, expanded }) => {
  const [isMoreActive, setIsMoreActive] = useState(text?.length <= collapsedLength);
  const onPressSeeMore = useCallback(() => {
    setIsMoreActive(true);
  }, []);
  return (
    <RegularText style={style}>
      {isMoreActive || expanded ? text : `${text.substr(0, collapsedLength)}...`}
      {!isMoreActive && !expanded && (
        <RegularText style={styles.seeMore} onPress={onPressSeeMore}>
          See more
        </RegularText>
      )}
    </RegularText>
  );
};

const styles = StyleSheet.create({
  seeMore: {
    color: Colors.touchResponsiveItems,
  },
});

export default CollapsableText;
