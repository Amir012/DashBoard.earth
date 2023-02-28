import React, { useEffect, useState } from "react";
import {
  View,
  ScrollView,
  Text,
  ImageBackground,
  Image,
  Platform,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import Button from "components/Button";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useLazyQuery } from "@apollo/client";
import Colors from "constants/Colors";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue } from "recoil";
import { LanguageData, LoggedInUserId, UserInfo } from "services/state";
import XLSX from "xlsx";
import * as FileSystem from "expo-file-system";
import * as Sharing from "expo-sharing";
import { GET_FORMS_ANSWERS } from "modules/Forms";
import { ActivityIndicator } from "react-native-paper";
import { styles } from "./styles";
import CustomBackButton from "screens/youScreen/components/CustomBackButton";
import moment from "moment";
import { analytics } from "services/analytics";
import { useSegment } from "hooks/useSegment";

const FormDownload: React.FC = () => {
  const userdata = useRecoilValue<any>(UserInfo);
  const navigation = useNavigation<any>();
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const language = useRecoilValue(LanguageData);
  const [formDataList, setFormDataList] = useState<any>(null);
  const { Segment } = useSegment();
  const [getFormUserAnswers, { data, loading, error }] = useLazyQuery(
    GET_FORMS_ANSWERS,
    {
      variables: { userId: loggedInUserId },
      fetchPolicy: "network-only",
    }
  );

  useEffect(() => {
    (async () => {
      const userId: any = await AsyncStorage.getItem("USER_ID");
      if (userId) {
        getFormUserAnswers({ variables: { userId } });
      }
    })();
  }, []);

  useEffect(() => {
    if (data && !loading) {
      let arrayIs: any = [];
      data?.memberships?.nodes?.map(({ entity }: any) => {
        entity?.actionsByOwnerId?.nodes?.map((item: any) => {
          if (item?.userActions?.totalCount > 0) {
            arrayIs.push({ ...item });
          }
        });
      });
      setFormDataList(arrayIs);
    }
  }, [data, loading]);

  function getFormattedDate(date: any) {
    let year = date?.getFullYear();
    let month = (1 + date?.getMonth())?.toString();
    month = month?.length > 1 ? month : "0" + month;
    let day = date?.getDate()?.toString();
    day = day?.length > 1 ? day : "0" + day;
    return month + "-" + day + "-" + year;
  }

  const formExportAnalytics = (formData: any) => {
    analytics.track("export_data", {
      action_name: formData?.name,
      action_owner: formData?.owner?.displayName,
    });
    Segment?.cio?.track(loggedInUserId, {
      name: "export_data",
      data: {
        action_name: formData?.name,
        action_owner: formData?.owner?.displayName,
      },
    });
  };

  const Share = (formData: any) => {
    let result: any = {};
    let finalResult: any = [];
    let formName;
    let ws;
    let wb;
    let actionItemRecord: any;
    if (formData?.userActions?.totalCount > 0) {
      let emptyStringNew: any = "";
      formData?.userActions?.nodes?.map((item: any) => {
        actionItemRecord = {};
        item?.userActionItems?.nodes?.map((actionItemData: any) => {
          if (actionItemData?.userForms?.totalCount > 0) {
            actionItemData?.userForms?.nodes?.map((formResult: any) => {
              result = {
                "Form Name": formResult?.form?.name,
              };
              const uniqueOrderList = [
                ...new Set(
                  formResult?.form?.formQuestions?.nodes?.map(
                    (value: any) => value?.questionId
                  )
                ),
              ];
              let emptyString: any = "";
              uniqueOrderList?.map((uniqueQuestionId: any) => {
                formResult?.userAnswers?.nodes?.map((item: any) => {
                  if (uniqueQuestionId === item?.question?.id) {
                    let dataIs = Object?.keys(result);
                    let exist = dataIs?.find(
                      (keyName: any) => keyName === item?.question?.label
                    );
                    if (exist) {
                      emptyString = emptyString + " ";
                      result[`${item?.question?.label}${emptyString}`] =
                        item?.text;
                    } else {
                      result[`${item?.question?.label}`] = item?.text;
                    }
                  }
                });
              });
              actionItemRecord = { ...actionItemRecord, ...result };
            });
          } else {
            let dataIs = Object?.keys(actionItemRecord);
            let exist = dataIs?.find(
              (keyName: any) =>
                keyName?.includes(actionItemData?.actionItem?.name) === true
            );
            if (exist) {
              emptyStringNew = emptyStringNew + " ";
              actionItemRecord[
                `${actionItemData?.actionItem?.name}/complete${emptyStringNew}`
              ] = actionItemData?.complete;
              actionItemRecord[
                `${actionItemData?.actionItem?.name}/Photo${emptyStringNew}`
              ] = actionItemData?.image?.url;
              actionItemRecord[
                `${actionItemData?.actionItem?.name}/Photo Location${emptyStringNew}`
              ] = actionItemData?.location?.geojson?.coordinates;
            } else {
              actionItemRecord[`${actionItemData?.actionItem?.name}/complete`] =
                actionItemData?.complete;
              actionItemRecord[`${actionItemData?.actionItem?.name}/Photo`] =
                actionItemData?.image?.url;
              actionItemRecord[
                `${actionItemData?.actionItem?.name}/Photo Location`
              ] = actionItemData?.location?.geojson?.coordinates
                ? actionItemData?.location?.geojson?.coordinates[0] +
                  "," +
                  actionItemData?.location?.geojson?.coordinates[1]
                : "0,0";
            }
          }
        });
        finalResult.push({
          "Action Name": formData?.name,
          "Date action taken": moment(item?.updatedAt).format(
            "MM/DD/YYYY - LT"
          ),
          "Action status verified": item?.verified,
          "Action status rejected": item?.rejected,
          ...actionItemRecord,
          "User Action id": item?.id,
        });
      });
      formName = formData?.name?.split(" ")?.join("-") || "FormList";
      if (formName?.length > 10) {
        formName = formName?.substring(0, 10);
      }
      formExportAnalytics(formData);
      ws = XLSX.utils.json_to_sheet(finalResult);
      wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, formName);
      const wbout = XLSX.write(wb, {
        type: "base64",
        bookType: "xlsx",
      });
      const Current_Date = getFormattedDate(new Date());
      const uri =
        FileSystem.cacheDirectory +
        `${Current_Date}-Export-for-${formName}.csv`;
      FileSystem.writeAsStringAsync(uri, wbout, {
        encoding: FileSystem.EncodingType.Base64,
      });

      Sharing.shareAsync(uri, {
        mimeType:
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        dialogTitle: "MyWater data",
        UTI: "com.microsoft.excel.xlsx",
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
          ? `${LanguageTranslation("HEY", language)} ${
              userdata?.getCurrentUser?.displayName
            }`
          : null}
      </Text>
      <ImageBackground
        style={styles.formBackImg}
        source={require("../../assets/images/YouBackground.png")}
      >
        <Image
          style={styles.formUserProfile}
          resizeMode="cover"
          source={
            userdata?.getCurrentUser?.profilePicture
              ? { uri: userdata?.getCurrentUser?.profilePicture?.url }
              : require("../../assets/images/confirmation.png")
          }
        />
        <ScrollView
          style={{ marginTop: 100, flexGrow: 1 }}
          showsVerticalScrollIndicator={false}
        >
          <Text style={[styles.formHeader, { marginVertical: 15 }]}>
            {LanguageTranslation("ACTION_EXPORT", language)}
          </Text>
          <View style={styles.formInner}>
            <View
              style={{ flex: 1, backgroundColor: Colors.warmNeutralGround }}
            >
              {formDataList?.length > 0 ? (
                formDataList?.map((item: any) => {
                  return (
                    <View
                      key={item?.id}
                      style={{ marginHorizontal: 26, marginTop: 20 }}
                    >
                      <Text style={styles.formTitle}>
                        {item?.localeStrings?.name}
                      </Text>
                      <Button
                        style={styles.formButtonHeight}
                        label={LanguageTranslation("EXPORT", language)}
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
                        style={styles.formTitle}
                      >{`You don't have access to any form data`}</Text>
                    </View>
                  ) : (
                    <ActivityIndicator
                      style={{ flex: 1 }}
                      size={"small"}
                      color={Colors.lightGreen}
                    />
                  )}
                </>
              )}
            </View>
          </View>
          <Button
            style={styles.formButton}
            label={LanguageTranslation("DONE", language)}
            onPress={() => navigation.navigate("MyDashboard")}
          />
        </ScrollView>
      </ImageBackground>
    </View>
  );
};
export default FormDownload;
