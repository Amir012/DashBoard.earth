import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Icon } from 'native-base';
import { Styles } from './styles';

export const SubmissionState = ({
  stateHandler,
  buttonTitle,
  error,
  iconName,
  title,
  description,
}) => {
  const styles: any = Styles({ error });

  return (
    <View style={styles.containerStyles}>
      <View style={styles.submissionContainer}>
        <View style={styles.row}>
          <View style={styles.center}>
            <View style={styles.status}>
              <Icon name={iconName} style={styles.checkMark} />
            </View>
          </View>
          <View style={styles.description}>
            <Text style={styles.submissionTitle}>{title}</Text>
            <Text style={styles.submissionDescription}>{description}</Text>
          </View>
        </View>
      </View>
      {buttonTitle ? (
        <TouchableOpacity onPress={stateHandler}>
          <View style={styles.button}>
            <Text style={styles.text}>{buttonTitle}</Text>
          </View>
        </TouchableOpacity>
      ) : null}
    </View>
  );
};
