import React, { useCallback, useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import BackBold from 'assets/svg/BackBold.svg';
import { styles } from './styles';
import { LanguageTranslation } from 'utils/LanguageData';
import { useRecoilState, useRecoilValue, useResetRecoilState } from 'recoil';
import { LanguageData, LoggedInUserId } from 'services/state';
import Button from 'components/Button';
import { useApolloClient, useMutation } from '@apollo/client';
import { DELETE_USER } from 'modules/Auth';
import { ACCESS_TOKEN } from 'services/storage';
import { useSegment } from 'hooks/useSegment';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { analytics } from 'services/analytics';
import { IS_LOGGED_IN } from 'modules/Auth';
import LoadingButton from 'components/LoadinButton';

const DeleteQueryScreen: React.FC = ({ navigation }) => {
  const resetList = useResetRecoilState(LoggedInUserId); // add state logic for swiches
  const language = useRecoilState(LanguageData);
  const userId = useRecoilValue(LoggedInUserId);
  const client = useApolloClient();
  const [deleteUser] = useMutation(DELETE_USER);
  const { Segment } = useSegment();
  const [loading, setLoading] = useState(false);

  const handleLogout = useCallback(async () => {
    AsyncStorage.removeItem('pagination');
    AsyncStorage.removeItem('ADDRESS');
    AsyncStorage.removeItem(ACCESS_TOKEN).then(() => {
      client.writeQuery({
        query: IS_LOGGED_IN,
        data: {
          isLoggedIn: false,
        },
      });
      client.resetStore();
      resetList();
      analytics.track('logout', { 'logged in': false });
      Segment.trackWithProperties('logout', { 'logged in': false });
      analytics.reset();
      Segment.reset();
    });
  }, []);

  const handleBack = () => {
    navigation.goBack();
  };

  const handleSubmit = () => {
    setLoading(true);
    deleteUser({
      variables: { userId: userId },
    })
      .then((res) => {
        console.log(res, 'response');
        setLoading(false);
        navigation.navigate('DeleteConfirmationScreen');
        handleLogout();
      })
      .catch((err) => {
        setLoading(false);
        console.log(err, 'error');
      });
  };

  return (
    <View style={styles.main}>
      <TouchableOpacity style={styles.backBtn} onPress={handleBack}>
        <BackBold width={18} />
      </TouchableOpacity>
      <Text style={styles.queryTitle}>
        {LanguageTranslation('DELETE_ACCOUNT_CONFIRMATION_TITLE', language[0])}
      </Text>
      <Text style={styles.queryDes}>
        {LanguageTranslation('DELETE_ACCOUNT_CONFIRMATION_SUBTITLE', language[0])}
      </Text>
      {loading ? (
        <LoadingButton containerStyle={styles.loadingBtn} />
      ) : (
        <Button
          style={styles.btn}
          onPress={handleSubmit}
          label={LanguageTranslation('DELETE_ACCOUNT_CONFIRMATION_BUTTON', language[0])}
        />
      )}
    </View>
  );
};
export default DeleteQueryScreen;
