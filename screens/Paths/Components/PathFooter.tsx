import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { styles } from '../Tabs/styles';

const PathFooter = ({ onPress }) => {
  return (
    <TouchableOpacity onPress={onPress} style={styles.loadMoreButtonView}>
      <Text style={styles.loadMoreBtn}>Load More</Text>
    </TouchableOpacity>
  );
};
export default PathFooter;
