import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import Modal from 'react-native-modal';
import Colors from 'constants/Colors';
import Markdown from 'react-native-markdown-renderer';

export default function OpenSettingModal({ notificationData, onPressBack, Visibility, onSubmit }) {
  return (
    <Modal visible={Visibility}>
      <View style={styles.mainContainer}>
        <View>
          <Markdown style={mdStyles}>
            {notificationData?.localeStrings?.richDescription ??
              `Don’t have time to complete all of the steps in this action?
                     Turn on notifications to get a reminder to finish later.`}
          </Markdown>
          <TouchableOpacity onPress={onSubmit} style={styles.submit}>
            <Text style={styles.btnText}>
              {notificationData?.localeStrings?.completedButtonText ?? 'Turn On'}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.maybeLater} onPress={onPressBack}>
            <Text style={styles.btnText}>maybe later</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const mdStyles = StyleSheet.create({
  heading2: {
    fontSize: 15,
    fontWeight: 'bold',
    textTransform: 'none',
    color: Colors.lightGreen,
    letterSpacing: 0.5,
    marginBottom: 0,
    paddingHorizontal: 15,
  },
  heading1: {
    fontSize: 15,
    fontWeight: 'bold',
    textTransform: 'none',
    color: Colors.lightGreen,
    letterSpacing: 0.5,
    marginBottom: 0,
    paddingHorizontal: 15,
  },
  checkbox: {
    paddingBottom: 20,
    paddingHorizontal: 30,
  },
  heading3: {
    fontSize: 13,
    fontWeight: 'bold',
    color: Colors.lightGreen,
    letterSpacing: 0.5,
    marginBottom: 0,
    paddingHorizontal: 15,
  },
  list_item: {
    color: 'white',
  },
  text: {
    fontSize: 15,
    lineHeight: 19,
    color: Colors.white,
    paddingHorizontal: 15,
    marginBottom: 0,
  },
});

const styles = StyleSheet.create({
  mainContainer: {
    width: '100%',
    paddingVertical: 50,
    backgroundColor: Colors.boldBlue,
    borderRadius: 20,
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  submit: {
    backgroundColor: Colors.boldGreenGround,
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginTop: 30,
    borderRadius: 30,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
  },
  maybeLater: {
    marginTop: 30,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnText: {
    textTransform: 'uppercase',
    fontSize: 12,
    color: Colors.white,
    letterSpacing: 1,
    fontWeight: '500',
  },
});
