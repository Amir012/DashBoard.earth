import Duration from 'components/Duration';
import Colors from 'constants/Colors';
import * as React from 'react';
import { View, TouchableOpacity, Text, Image } from 'react-native';
import Time from 'assets/svg/clockTransparent.svg';
import Typography from 'constants/Typography';
import HalfSun from 'assets/svg/halfSun.svg';
import moment from 'moment';
import { styles } from './styles';
import RegularText from 'components/RegularText';
import { useRecoilState } from 'recoil';
import { LanguageData } from 'services/state';
import { LanguageTranslation } from 'utils/LanguageData';

interface Props {
  onPressEvent?: any;
  EventData?: any;
  BackgroundColor?: any
}
const ImpactActionCard: React.FC<Props> = ({ onPressEvent, EventData, BackgroundColor }) => {
  const language = useRecoilState(LanguageData);
  let { userActions } = EventData;
  const [EndDate, setEndDate] = React.useState('');
  const [EndMonth, setEndMonth] = React.useState('');

  React.useEffect(() => {
    const date = moment(EventData?.endDate).format('DD');
    const mnth = moment(EventData?.endDate).format('MMM');
    setEndDate(date);
    setEndMonth(mnth);
  }, []);

  return (
    <TouchableOpacity
      style={[
        styles.impactActionContainer,
        {
          backgroundColor: userActions?.nodes[0]?.complete
            ? Colors.mainlyBlue
            : userActions?.nodes[0]?.actionStarted
              ? Colors.accentCoral
              : 'transparent',
        },
      ]}
      onPress={onPressEvent}
    >
      <View style={styles.impactContainer}>
        <Image style={styles.impactImg} source={{ uri: EventData?.photo?.url }} />
        {EventData?.endDate ? (
        <View style={{ position: 'absolute', top: -1, left: -1 }}>
          <HalfSun />
          <Text style={[styles.impactDate, Typography.HeadingMedium]}>
            {EndMonth} {EndDate}
          </Text>
        </View>): null}
        <View style={{ marginTop: 10, marginHorizontal: 26 }}>
          <Duration
            icon={<Time />}
            style={{ alignSelf: 'flex-end' }}
            textStyle={{
              color: Colors.lightYellow,
              fontSize: 10,
              fontFamily: 'karla-bold',
              lineHeight: 16,
              textAlign: 'right',
            }}
            duration={EventData?.timeRequired}
          />
        </View>
        <Text style={[styles.impactTitle, Typography.HeadingSmall]} numberOfLines={1}>
          {EventData?.localeStrings?.title}
        </Text>
        <Text style={[styles.impactDes, Typography.Bodyregular]} numberOfLines={3}>
          {EventData?.localeStrings?.discoveryDescription}
        </Text>
      </View>
      {userActions?.nodes[0]?.complete || userActions?.nodes[0]?.actionStarted ? (
        <View style={{ height: 47, justifyContent: 'center' }}>
          <RegularText style={[styles.programActionButtonText, Typography.Label]}>
            {userActions?.nodes[0]?.complete
              ? `${LanguageTranslation('COMPLETED', language[0])}`
              : `${LanguageTranslation('RETURN_AND_FINISH', language[0])}`}
          </RegularText>
        </View>
      ) : null}
    </TouchableOpacity>
  );
};
export default ImpactActionCard;
