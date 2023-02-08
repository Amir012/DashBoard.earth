import React, { useEffect, useState } from "react";
import {
  ScrollView,
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  FlatList,
} from "react-native";
import AntDesign from "react-native-vector-icons/AntDesign";
import { TextInput } from "react-native-paper";
import { Center } from "native-base";
import {
  OBJECT_CREATION_ACTION_ITEMS,
  OBJECT_LIST,
} from "modules/Objects/queries";
import Button from "components/Button";
import Colors from "constants/Colors";
import { RouteProp } from "@react-navigation/native";
import { ParamList } from "navigation/tabs/types";
import { StackNavigationProp } from "@react-navigation/stack";
import { ActivityIndicator } from "react-native-paper";
import { useMutation, useQuery } from "@apollo/client";
import { images } from "assets/images";
import Screen from "components/Screen";
import Modal from "react-native-modal";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilState, useRecoilValue, useSetRecoilState } from "recoil";
import { default as ProgressImage } from "react-native-image-progress";
import {
  LanguageData,
  LoggedInUserId,
  ObjectTypeData,
  PhotoUploadParams,
} from "services/state";
import Typography from "constants/Typography";
import { AddAttributes, CreateObject } from "modules/Objects";
import { COMPLETE_USER_ACTION_WITH_OBJECT } from "modules/Actions";
import {
  GET_PROGRAM_TRACKS,
  GET_PROGRAM_TRACK_ACTIONS,
  GET_SINGLE_TRACK_NAME,
} from "modules/Program";
import LoadingButton from "components/LoadinButton";
import { useSegment } from "hooks/useSegment";
import { analytics } from "services/analytics";

interface Props {
  route: RouteProp<ParamList, "MoreInfoActionDetail">;
  navigation: StackNavigationProp<ParamList, "MoreInfoActionDetail">;
}

const GardenRegisterScreen: React.FC<Props> = ({ navigation, route }) => {
  const language = useRecoilState(LanguageData);
  const photoUploadParam = useSetRecoilState(PhotoUploadParams);
  const objectTypeData = useRecoilValue<any>(ObjectTypeData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const paramValues = useRecoilValue<any>(PhotoUploadParams);
  const { stepData, id, actionId, trackId, userActionList } = paramValues;
  let stepDataGardenValue = route?.params?.stepData;
  const [treeName, setTreeName] = useState('');
  const [visible, setVisible] = useState(false);
  const [loadingMutation, setLoadingMutation] = useState(false);
  const [objectType, setObjectType] = useState<any>({});
  const [selectedSpecies, setselectedSpecies] = useState<any>([]);
  const [selectMatureTree, setSelectMatureTree] = useState<any>('');
  const [Species, setSpecies] = useState<any>(null);
  const [specificSpecies, setSpecificSpecies] = useState(null);
  const [imageAvatar, setImageAvatar] = useState<any>(null);
  const { Segment } = useSegment();
  const { loading, data } = useQuery(OBJECT_CREATION_ACTION_ITEMS, {
    variables: { actionId: actionId },
    
    fetchPolicy: 'network-only',
  });  

  const [createTree] = useMutation(CreateObject, {
    refetchQueries: [{ query: OBJECT_LIST }],
  });

  const { data: singleTrackdata } = useQuery(GET_SINGLE_TRACK_NAME,{
    variables: { trackId },
    fetchPolicy: "no-cache",
  });
  const [addAtributes] = useMutation(AddAttributes, {
    refetchQueries: [{ query: OBJECT_LIST }],
  });
  const [completeUserAction] = useMutation(COMPLETE_USER_ACTION_WITH_OBJECT);

  const selectSpecies = (item: any) => () => {
    setVisible(false);
    const dataIs = Species.find((specie: any) =>
      specie?.values?.nodes.find((value: any) => value?.id === item?.id)
    );
    item = { ...item, attributeId: dataIs?.id };
    if (dataIs?.name === "tree maturity") {
      setSelectMatureTree(item);
    }
    if (selectedSpecies?.length > 0) {
      selectedSpecies[dataIs?.attrOrder - 1] = item;
      setselectedSpecies([...selectedSpecies]);
    } else {
      selectedSpecies[0] = item;
      setselectedSpecies([...selectedSpecies]);
    }
    let arrayIs: any = [];
    selectedSpecies?.map((item: any) => {
      if (item) {
        arrayIs.push(item);
      }
    });
    setselectedSpecies([...arrayIs]);
  };

  const handleValue = (attributeList: any) => {
    const data: any = selectedSpecies.find((item: any) =>
      attributeList?.nodes?.find((data: any) => item?.id === data?.id)
    );
    return data?.name;
  };


  useEffect(() => {
    if (!loading && data) {
      let objectData = objectTypeData?.find(
        (item: any) => item?.name === data?.action?.objectType?.name
      );
      if (objectData) {
        let dataIs = {...objectData, name: data?.action?.objectType?.localeStrings?.name?.toString()}
        setObjectType(dataIs);
      }
      const uploadExist = data?.action?.actionItems?.nodes?.find(
        ({ itemType: { slug } }: any) => slug === "update-object-avatar-image"
      );
      if (uploadExist) {
        setImageAvatar({ ...uploadExist, url: stepData?.image?.url });
      }
      setSpecies(
        data?.action?.objectType?.attrs?.nodes?.filter(
          (item: any) => item?.values?.nodes?.length > 0
        )
      );
    }
  }, [data, loading]);

  const updateImage = async () => {
    if (Species?.length === selectedSpecies?.length) {
      if (imageAvatar) {
        const paramsValues = {
          stepData: imageAvatar,
          id,
          actionId,
          trackId,
          userActionList,
          treeName,
          selectedSpecies,
          selectMatureTree,
          objectType,
          title: imageAvatar?.localeStrings?.name,
        };
        photoUploadParam(paramsValues);
        navigation.navigate("DetailPhotoUpload", {
          stepDataObject: stepData,
          selectMatureTree,
          simplePhotoUplloading: true,
        });
      } else {
        setLoadingMutation(true);
        let treeIdIs: any;
        await createTree({
          variables: {
            name: treeName || "Apple",
            typeId: objectType?.id,
            trackId: trackId,
          },
        }).then((res) => {
          treeIdIs = res?.data?.createObject?.object?.id;
        });
        selectedSpecies?.map(async (item: any) => {
          await addAtributes({
            variables: {
              text: item?.name,
              image: item?.photo,
              description: item?.description,
              objectId: treeIdIs,
              attrId: item?.attributeId, // species
              valueId: item?.id, // which species
            },
          });
        });
        await completeUserAction({
          variables: {
            objectId: treeIdIs,
            userActionItemId: userActionList[0]?.id,
          },
          refetchQueries: [GET_PROGRAM_TRACK_ACTIONS, GET_PROGRAM_TRACKS],
        });
        analytics.track("action item - object creation completed", {
          actionTitle: stepData?.action?.localeStrings?.title,
          actionItemDescription: stepData?.localeStrings?.description,
          actionObjectTypeAssocation: objectType?.name,
          objectAttributeOrder_1_Value: selectedSpecies[0]?.name,
          objectAttributeOrder_2_Value: selectedSpecies[1]?.name,
          objectAttributeOrder_3_Value: selectedSpecies[2]?.name || "",
        });
        Segment?.cio?.track(loggedInUserId, {
          name: "action item - object creation completed",
          data: {
            actionTitle: stepData?.action?.localeStrings?.title,
            actionItemDescription: stepData?.localeStrings?.description,
            actionObjectTypeAssocation: objectType?.name,
            objectAttributeOrder_1_Value: selectedSpecies[0]?.name,
            objectAttributeOrder_2_Value: selectedSpecies[1]?.name,
            objectAttributeOrder_3_Value: selectedSpecies[2]?.name || "",
          },
        });
        if (selectMatureTree !== "") {
          Segment?.cio?.track(loggedInUserId, {
            name: "action completion - tree registered",
            data: {
              action_program_name: singleTrackdata?.track?.name,
              tree_maturity: selectMatureTree?.name,
            },
          });
          analytics.track("action completion - tree registered", {
            action_program_name: singleTrackdata?.track?.name,
            tree_maturity: selectMatureTree?.name,
          });
        }

        setLoadingMutation(false);
        navigation.replace("RegisterSuccessScreen");
      }
    } else {
      alert("Select Attributes first");
    }
  };

  const getAttributeOrder = (index, item) => {
    setSpecificSpecies(item?.values?.nodes);
    setVisible(true);
  };

  const backNavigation = () => {
    navigation.goBack();
  };

  useEffect(() => {
    if (
      stepData?.action?.localeStrings?.title ||
      stepData?.localeStrings?.description
    ) {
      analytics.track("action item - object creation started", {
        actionTitle: stepData?.action?.localeStrings?.title,
        actionItemDescription: stepData?.localeStrings?.description,
      });
      Segment?.cio?.track(loggedInUserId, {
        name: "action item - object creation started",
        data: {
          actionTitle: stepData?.action?.localeStrings?.title,
          actionItemDescription: stepData?.localeStrings?.description,
        },
      });
    }
  }, [stepData]);
  return (
    <Screen style={styles.mainContainer}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          keyboardShouldPersistTaps="always"
          contentContainerStyle={styles.container}
        >
          <TouchableOpacity onPress={backNavigation} style={styles.backButton}>
            <Image
              source={images.backIcon}
              style={{ tintColor: Colors.mainlyGreen }}
            />
          </TouchableOpacity>
          <Text style={styles.title}>
            {stepDataGardenValue?.localeStrings?.richDescription}
          </Text>
          <Text style={styles.des}>
            {stepDataGardenValue?.localeStrings?.richCompletionConfirmation}
          </Text>
          <ProgressImage
            renderIndicator={() => (
              <ActivityIndicator color={Colors.boldGreenGround} />
            )}
            resizeMode="contain"
            style={styles.img}
            source={{ uri: stepDataGardenValue?.image?.url }}
          />
          {!loading && Species ? (
            <>
              <TextInput
                mode="outlined"
                label={
                  objectType?.name
                    ? `${LanguageTranslation(
                        "NAME_YOUR",
                        language[0]
                      )} ${objectType?.name.toLowerCase()}`
                    : null
                }
                style={[styles.input, Typography.Bodyregular]}
                value={treeName}
                onChangeText={(text) => setTreeName(text)}
                theme={{
                  colors: {
                    primary: Colors.boldBlue,
                    text: Colors.boldBlue,
                    background: Colors.waterGreen,
                    placeholder: Colors.boldBlue,
                  },
                }}
              />
              {!loading && Species
                ? Species?.map((item: any, index: any) => (
                    <TouchableOpacity
                      key={item?.id}
                      onPress={() => getAttributeOrder(index, item)}
                      style={{ marginTop: 20 }}
                    >
                      <TextInput
                        label={item?.label}
                        onTouchStart={() => getAttributeOrder(index, item)}
                        mode="outlined"
                        style={[styles.inputOne, Typography.Bodyregular]}
                        right={
                          <TextInput.Icon
                            name={() => (
                              <AntDesign
                                name="caretdown"
                                color="#5F6368"
                                size={12}
                              />
                            )}
                            onPress={() => getAttributeOrder(index, item)}
                          />
                        }
                        value={handleValue(item?.values)}
                        placeholder={item?.label}
                        placeholderTextColor={Colors.black}
                        editable={false}
                        theme={{
                          colors: {
                            primary: Colors.boldBlue,
                            text: Colors.black,
                            background: Colors.waterGreen,
                            placeholder: Colors.iconGray,
                          },
                        }}
                      />
                    </TouchableOpacity>
                  ))
                : null}
              <Modal
                isVisible={visible}
                onBackButtonPress={() => setVisible(false)}
                onBackdropPress={() => setVisible(false)}
                onDismiss={() => setVisible(false)}
              >
                <View style={styles.modal}>
                  <Center style={{ flex: 1 }}>
                    {!loading && specificSpecies ? (
                      <FlatList
                        data={specificSpecies}
                        style={{ width: "100%" }}
                        keyExtractor={(item: { id: string }) => item.id}
                        showsVerticalScrollIndicator={false}
                        renderItem={({ item }: any) => (
                          <>
                            <TouchableOpacity
                              style={styles.buttonSelection}
                              onPress={selectSpecies(item)}
                            >
                              <Text style={styles.children}>{item?.name}</Text>
                            </TouchableOpacity>
                            <View
                              style={{
                                borderColor: "#212121",
                                borderWidth: 0.5,
                                width: "100%",
                              }}
                            />
                          </>
                        )}
                      />
                    ) : (
                      <ActivityIndicator color={Colors.warmNaturalType} />
                    )}
                  </Center>
                </View>
              </Modal>
              {loadingMutation ? (
                <LoadingButton containerStyle={styles.button} />
              ) : (
                <Button
                  disabled={treeName === "" && true}
                  style={styles.button}
                  label={`${LanguageTranslation("NEXT", language[0])}`}
                  onPress={() => updateImage()}
                />
              )}
            </>
          ) : (
            <ActivityIndicator
              style={{ marginTop: 100 }}
              color={Colors.boldGreenGround}
            />
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    paddingHorizontal: 26,
  },
  mainContainer: {
    paddingTop: 40,
    backgroundColor: Colors.waterGreen,
  },
  backButton: {
    marginTop: 16,
  },
  title: {
    ...Typography.HeadingMedium,
    color: Colors.primaryGround900,
    marginTop: 13,
    textAlign: "center",
  },
  des: {
    ...Typography.Bodyregular,
    color: Colors.primaryGround900,
    marginTop: 20,
  },
  input: {
    marginTop: 40,
    height: 55,
  },
  inputOne: {
    height: 55,
  },
  img: {
    width: "100%",
    height: 232,
    marginTop: 40,
  },
  button: {
    marginTop: 40,
    marginBottom: 80,
    backgroundColor: Colors.lightGreen,
  },
  buttonSelection: {
    width: "100%",
    paddingLeft: 13,
    justifyContent: "center",
    height: 45,
  },
  children: {
    ...Typography.Bodyregular,
    color: Colors.primaryGround900,
  },
  modal: {
    borderRadius: 8,
    backgroundColor: Colors.faloralWhite,
    height: 600,
  },
});

export default GardenRegisterScreen;
