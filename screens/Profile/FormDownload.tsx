import React, { useEffect, useState } from 'react';
import { View, ScrollView, Text, ImageBackground, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Button from 'components/Button';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useLazyQuery } from '@apollo/client';
import Colors from 'constants/Colors';
import { LanguageTranslation } from 'utils/LanguageData';
import { useRecoilState, useRecoilValue } from 'recoil';
import { LanguageData, UserInfo } from 'services/state';
import Typography from 'constants/Typography';
import XLSX from 'xlsx';
import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { GET_FORMS_ANSWERS } from 'modules/Forms';
import { ActivityIndicator } from 'react-native-paper';
import { styles } from './styles';
import CustomBackButton from 'screens/youScreen/components/CustomBackButton';

const FormDownload: React.FC = ({ userId, route }) => {
  const userdata = useRecoilValue(UserInfo);
  const navigation = useNavigation();
  const language = useRecoilState(LanguageData);
  const [formDataList, setFormDataList] = useState(null);
  const [getFormUserAnswers, { data, loading }] = useLazyQuery(
    GET_FORMS_ANSWERS,
    {
      fetchPolicy: 'network-only',
    }
  );

  useEffect(() => {
    (async () => {
      const userId: any = await AsyncStorage.getItem('USER_ID');
      if (userId) {
        getFormUserAnswers({ variables: { userId } });
      }
    })();
  }, []);

  useEffect(() => {
    if (data && !loading) {
      const finalArray: any = [];
      const uniqueList = [
        ...new Set(data?.userForms?.nodes?.map((value) => value?.formId)),
      ];
      uniqueList?.map((item) => {
        let emptyArray: any = [];
        data?.userForms?.nodes?.map((formData) => {
          if (formData?.formId === item) {
            emptyArray.push(formData);
          }
        });
        finalArray.push({ nodes: [...emptyArray], formId: item });
      });
      setFormDataList(finalArray);
    }
  }, [data, loading]);

  const Share = (formData) => {
    let result: any = {};
    let finalResult: any = [];
    let DataIs;
    var formName;
    var ws;
    var wb;
    if (formData?.nodes?.length > 0) {
      formData?.nodes?.map((item) => {
        DataIs = item?.userAnswers?.nodes;
        for (var i = 0; i < item?.userAnswers?.nodes.length; i++) {
          result[`${DataIs[i]?.question?.name}`] = DataIs[i]?.text;
        }
        finalResult.push({
          FormName: item?.form?.name,
          ...result,
          UserDisplayName: item?.user?.displayName,
          ID: item?.formId,
          UpdatedAt: item?.updatedAt,
          Owner: item?.owner?.displayName,
        });
      });
      formName =
        formData?.nodes[0]?.form?.name?.split(' ')?.join('-') || 'FormList';
      ws = XLSX.utils.json_to_sheet(finalResult);
      wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, formName);
      const wbout = XLSX.write(wb, {
        type: 'base64',
        bookType: 'xlsx',
      });
      const uri = FileSystem.cacheDirectory + `${formName}.xlsx`;
      FileSystem.writeAsStringAsync(uri, wbout, {
        encoding: FileSystem.EncodingType.Base64,
      });

      Sharing.shareAsync(uri, {
        mimeType:
          'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        dialogTitle: 'MyWater data',
        UTI: 'com.microsoft.excel.xlsx',
      });
    }
  };
  const handlePressBack = () => {
    navigation.goBack();
  };
  const handlePressSetting = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.formMainView}>
      <CustomBackButton
        containerStyle={{ marginTop: 48 }}
        onPress={handlePressBack}
        onPressSetting={handlePressSetting}
      />
      <Text style={styles.formUserName}>
        {userdata?.getCurrentUser?.displayName
          ? `${LanguageTranslation('HEY', language[0])} ${
              userdata?.getCurrentUser?.displayName
            }`
          : null}
      </Text>
      <ImageBackground
        style={styles.formBackImg}
        source={require('../../assets/images/YouBackground.png')}
      >
        <Image
          style={styles.formUserProfile}
          resizeMode='cover'
          source={
            userdata?.getCurrentUser?.profilePicture
              ? { uri: userdata?.getCurrentUser?.profilePicture?.url }
              : require('../../assets/images/confirmation.png')
          }
        />
        <ScrollView
          style={{ marginTop: 100 }}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.formHeader}>
            {LanguageTranslation('FORMS_DOWNLOAD', language[0])}
          </Text>
          <View style={styles.formInner}>
            <View
              style={{ flex: 1, backgroundColor: Colors.warmNeutralGround }}
            >
              {formDataList?.length > 0 ? (
                formDataList?.map((item) => {
                  return (
                    <View style={{ marginHorizontal: 26, marginTop: 20 }}>
                      <Text style={[styles.formTitle, Typography.HeadingSmall]}>
                        {item?.nodes[0]?.form?.name}
                      </Text>
                      <Button
                        style={styles.formButtonHeight}
                        label={'Export'}
                        onPress={() => Share(item)}
                      />
                      <View style={styles.formBorder} />
                    </View>
                  );
                })
              ) : (
                <>
                  {formDataList && formDataList?.length <= 0 ? (
                    <View style={{ marginHorizontal: 26, marginTop: 20 }}>
                      <Text
                        style={[styles.formTitle, Typography.HeadingSmall]}
                      >{`You don't have access to any form data`}</Text>
                    </View>
                  ) : (
                    <ActivityIndicator
                      style={{ flex: 1 }}
                      size={'small'}
                      color={Colors.lightGreen}
                    />
                  )}
                </>
              )}
            </View>
          </View>
          <Button
            style={styles.formButton}
            label={LanguageTranslation('DONE', language[0])}
            onPress={() => navigation.navigate('MyDashboard')}
          />
        </ScrollView>
      </ImageBackground>
    </View>
  );
};

export const ProfileSettings = () => {
  const [userId, setUserId] = React.useState(null);

  React.useEffect(() => {
    (async () => {
      const Id: any = await AsyncStorage.getItem('USER_ID');
      setUserId(Id);
    })();
  }, []);
  return <Logout userId={userId} />;
};

export default FormDownload;
