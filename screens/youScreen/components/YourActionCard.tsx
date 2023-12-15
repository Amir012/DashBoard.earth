import React from 'react';
import { Text, View, TouchableOpacity } from 'react-native';
import { styles } from './styles';
import GoArrow from 'assets/svg/GoArrow.svg';
import moment from 'moment';
import { useSetRecoilState } from 'recoil';
import { FromYouTab } from 'services/state';

interface Props {
  data: any;
  onPress: any
}

const YourActionCard: React.FC<Props> = ({ data, onPress }) => {
  const setFromYouTab = useSetRecoilState(FromYouTab);

  const getDate = (date: any) => {
    const dateIs = moment(date).format('YYYY-MM-DD');
    return dateIs;
  };

  const handlePress = () => {
    setFromYouTab(true);
    if (data) {
      onPress(data?.action?.id, data?.objectId, data?.track?.id);
    }
  };

  return (
    <View>
      <TouchableOpacity style={styles.yourActionCardContainer} onPress={handlePress}>
        <View style={{ flex: 1, marginRight: 38 }}>
          <Text numberOfLines={1} style={styles.yourActionCardTitle}>
            {data?.action?.localeStrings?.title}
          </Text>
          <Text numberOfLines={2} style={styles.yourActionCardDes}>
            {data?.action?.localeStrings?.discoveryDescription}
          </Text>
          <Text style={styles.yourActionCardDate}>{getDate(data?.updatedAt)}</Text>
        </View>
        <TouchableOpacity onPress={handlePress}>
          <GoArrow />
        </TouchableOpacity>
      </TouchableOpacity>
    </View>
  );
};
export default YourActionCard;
