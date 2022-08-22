import React from 'react';
import { Text, View, TouchableOpacity } from 'react-native';
import { styles } from './styles';
import Colors from 'constants/Colors';
import GoArrow from 'assets/svg/GoArrow.svg';
import moment from 'moment';
import { useSetRecoilState } from 'recoil';
import { FromYouTab } from 'services/state';

const YourActionCard: React.FC<Props> = ({ data, onPress }) => {
  const setFromYouTab = useSetRecoilState(FromYouTab);

  const getDate = (date: any) => {
    const dateIs = moment(date).format('YYYY-DD-MM');
    return dateIs;
  };

  const handlePress = () => {
    setFromYouTab(true);
    if (data) {
      onPress(data?.action?.id, data?.objectId);
    }
  };

  return (
    <View>
      <TouchableOpacity style={styles.yourActionCardContainer} onPress={handlePress}>
        <View style={{ flex: 1, marginRight: 7 }}>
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
      {/* <View
        style={{
          borderBottomWidth: 1,
          marginHorizontal: 26,
          borderBottomColor: Colors.primaryGround900,
          marginTop: 20,
        }}
      /> */}
    </View>
  );
};
export default YourActionCard;
