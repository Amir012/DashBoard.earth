import React from 'react';
import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  FlatList,
  Image,
} from 'react-native';
import { styles } from './Tabs/styles';
import Union from 'assets/svg/Union.svg';
import { DummyData } from 'utils/DummyData';
import Button from 'components/Button';
import PathFooter from './Components/PathFooter';

const PathOnboarding = () => {
  const handleFooter = () => {
    console.log('handle Footer');
  };
  return (
    <SafeAreaView style={styles.morePathMain}>
      <ScrollView
        style={styles.morePathScroll}
        bounces={false}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.pathOnboardingHeading}>{'All Paths'}</Text>
        <View style={styles.pathOnboardingRowView}>
          <Text style={styles.morePathHeadingText}>{'WHAT’S A PATH?'}</Text>
          <Union />
        </View>
        <Text style={styles.pathOnboardingSubHeading}>
          {
            'Pick one or more paths to guide your actions and track your impact.'
          }
        </Text>
        <FlatList
          data={DummyData}
          contentContainerStyle={{ marginVertical: 8 }}
          bounces={false}
          keyExtractor={(item: { id: string }) => item.id}
          ListFooterComponent={<PathFooter onPress={handleFooter} />}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }: any) => (
            <View style={styles.morePathMainContainer}>
              <View style={styles.morePathSubContainer}>
                <Image style={styles.morePathImage} source={item?.image} />
                <Text style={styles.morePathTitle}>{item?.title} </Text>
                <Text style={styles.morePathDescription}>
                  {item?.description}{' '}
                </Text>
              </View>
              <Button style={styles.morePathBtn} label={item?.btn} />
              {item?.new ? (
                <View style={styles.morePathNewView}>
                  <Text style={styles.morePathNewtext}>{item?.new}</Text>
                </View>
              ) : null}
            </View>
          )}
        />
      </ScrollView>
    </SafeAreaView>
  );
};
export default PathOnboarding;
