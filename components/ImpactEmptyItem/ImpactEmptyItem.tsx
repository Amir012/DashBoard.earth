import { ScrollView, View, Text, StyleSheet } from 'react-native';
import * as React from 'react';
import Button from 'components/Button';
import Colors from 'constants/Colors';

const ImpactEmptyItem = ({ navigation }) => {
  const { navigate } = navigation;

  return (
    <ScrollView showsVerticalScrollIndicator={false} alwaysBounceVertical={false}>
      <View style={styles.container}>
        <Text numberOfLines={2} style={styles.textStyles}>
          Your community's Impact will be displayed here.
        </Text>
      </View>
      <View style={styles.buttonContainer}>
        <Button
          style={styles.buttonStyles}
          label="Discover Actions"
          onPress={() => navigate('ProgramDiscoveryList')}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  buttonContainer: {
    alignSelf: 'center',
    marginTop: 16,
    marginBottom: 15,
    maxWidth: '65%',
  },
  buttonStyles: {
    alignSelf: 'center',
    marginTop: 20,
    height: 36,
  },
  container: {
    flexDirection: 'column',
    marginTop: 24,
    padding: 16,
    backgroundColor: Colors.lowContrastGround800,
    height: 80,
    borderRadius: 16,
    width: '100%',
  },
  textStyles: {
    lineHeight: 24,
    fontWeight: '400',
    fontSize: 16,
    color: Colors.text,
  },
});

export { ImpactEmptyItem };
