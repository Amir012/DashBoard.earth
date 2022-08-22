import React, { memo } from 'react';
import { View, StyleSheet, Image } from 'react-native';
import Button from 'components/Button';
import TitleText from 'components/TitleText';
import Duration from 'components/Duration';
import Colors from 'constants/Colors';

interface Props {
  actionData: any;
  onPress: (actionId: string) => void;
}

const SavedItem: React.FC<Props> = ({ actionData, onPress }) => {
  const handlePress = () => {
    if(actionData){
      onPress(actionData?.id);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.contentContainer}>
        <View style={styles.topContainer}>
          <Image source={{ uri: actionData?.photo?.url }} style={styles.image} />
          <View style={styles.textContainer}>
            <TitleText style={styles.titleText}>
              {actionData?.localeStrings?.title ?? 'undefined'}
            </TitleText>
            <Duration duration={actionData?.timeRequired ?? 'undefined'} />
          </View>
        </View>
        <Button
          style={{ backgroundColor: Colors.lightGreen }}
          labelStyle={{ color: Colors.primaryGround900 }}
          label={actionData?.localeStrings?.callToAction}
          onPress={handlePress}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 15,
    paddingTop: 15,
  },
  contentContainer: {
    borderRadius: 15,
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: Colors.boldBlue,
  },
  topContainer: {
    flexDirection: 'row',
    paddingBottom: 15,
  },
  image: {
    width: 85,
    height: 85,
    borderRadius: 10,
  },
  textContainer: {
    flex: 1,
    paddingLeft: 15,
    paddingBottom: 3,
    justifyContent: 'space-between',
  },
  titleText: {
    fontSize: 18,
    textTransform: 'none',
  },
});

export default memo(SavedItem);
