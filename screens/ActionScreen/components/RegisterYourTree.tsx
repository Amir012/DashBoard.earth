import React, { useCallback, useEffect, useState } from "react";
import {
  ScrollView,
  View,
  Text,
  Image,
  TextInput,
  Platform,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import Container from "native-base";
import { SPECIES_LIST } from "modules/Objects/queries";
import RegularText from "components/RegularText";
import Button from "components/Button";
import Colors from "constants/Colors";
import { ActivityIndicator } from "react-native-paper";
import Markdown from "react-native-markdown-renderer";
import { StackActions } from "@react-navigation/native";
import { useLazyQuery, useMutation, useQuery } from "@apollo/client";
import {
  COMPLETE_USER_ACTION,
  CREATE_USER_ACTIONS,
  INCOMPLETE_USER_ACTIONS,
  TREES_COMPLETE_ACTION,
} from "modules/Actions";
import { images } from "assets/images";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useTheme } from "react-native-paper";
import ArrowDown from "assets/svg/arrow-down-orange.svg";
import { CreateObject, AddAttributes } from "modules/Objects/mutations";
import { OBJECT_LIST } from "modules/Objects";
import Screen from "components/Screen";
import Modal from "react-native-modal";
import get from "lodash.get";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilState, useRecoilValue } from "recoil";
import {
  LanguageData,
  LoggedInUserId,
  OwnerID,
  TrackTypeData,
} from "services/state";
import {
  FILTERD_TRACKS_ACTION_LIST,
  GET_ALL_ACTIONS,
  GET_All_Track_and_Action,
  GET_PROGRAM_OBJECT_CARE_ACTIONS,
  GET_PROGRAM_TRACK_ACTIONS,
} from "modules/Program";

interface Props {
  route: any;
  navigation: any;
}

const RegisterYourTree: React.FC<Props> = ({ navigation, route }) => {
  const language = useRecoilState(LanguageData);
  let stepData, id, actionId, link, urlLink, trackId;
  if (route?.params) {
    stepData = route?.params?.stepData;
    id = route?.params?.id;
    actionId = route?.params?.actionId;
    link = route?.params?.link;
    urlLink = route?.params?.urlLink;
    trackId = route?.params?.trackId;
  }
  const [completeUserAction] = useMutation(COMPLETE_USER_ACTION, {});
  const popAction = StackActions.pop(1);
  const theme = useTheme();
  const { colors } = theme;
  const [treeName, setTreeName] = useState("");
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const trackTypeData = useRecoilValue(TrackTypeData);
  const ownerId = useRecoilValue(OwnerID);

  const [visible, setVisible] = useState(false);
  const [selectedSpecies, setselectedSpecies] = useState("");
  const [objectId, setObjectId] = useState(null);
  const [actionValueId, setactionValueId] = useState(null);
  const [selectedSpeciesId, setselectedSpeciesId] = useState("");
  const [selectSpecieImage, setselectSpecieImage] = useState(null);
  const [selectSpecieDescription, setSelectSpecieDescription] = useState("");
  const [loadingMutation, setLoadingMutation] = useState(false);

  const [createUserActions] = useMutation(CREATE_USER_ACTIONS);

  const [createTree] = useMutation(CreateObject, {
    refetchQueries: [{ query: OBJECT_LIST }],
  });
  const [addAtributes] = useMutation(AddAttributes, {
    refetchQueries: [{ query: OBJECT_LIST }],
  });

  const [
    getProgramTreeCare,
    { data: TreesData, loading: TreesLoading, error: TreesError },
  ] = useLazyQuery(GET_PROGRAM_OBJECT_CARE_ACTIONS, {
    fetchPolicy: "network-only",
  });

  const [
    getUserActions,
    {
      data: InCompleteuserActionsData,
      error: InCompleteuserActionsError,
      loading: InCompleteuserActionsLoading,
    },
  ] = useLazyQuery(INCOMPLETE_USER_ACTIONS, {
    fetchPolicy: "network-only",
  });

  const [treesCompletion] = useMutation(TREES_COMPLETE_ACTION);

  const { loading, data } = useQuery(SPECIES_LIST, {
    fetchPolicy: "network-only",
  });
  const selectSpecies =
    ({
      name,
      id,
      photo,
      description,
    }: {
      photo: { url: string };
      name: string;
      id: string;
      description: string;
    }) =>
    () => {
      setVisible(false);
      setselectedSpecies(name);
      setselectedSpeciesId(id);
      setselectSpecieImage(photo);
      setSelectSpecieDescription(description);
    };

  useEffect(() => {
    if (actionValueId) {
      createUserActions({
        variables: { userId: loggedInUserId, actionId: actionValueId, trackId },
        refetchQueries: [INCOMPLETE_USER_ACTIONS],
      }).then((res) => {
        getUserActions({
          variables: { actionId: actionValueId, userId: loggedInUserId },
        });
      });
    }
  }, [actionValueId]);

  useEffect(() => {
    if (InCompleteuserActionsData && !InCompleteuserActionsLoading) {
      let objectIdValue: any;
      TreesData?.tracks?.nodes[0]?.objects?.nodes?.map((object) => {
        object?.type?.tracks?.nodes?.map((value) => {
          value?.trackActions?.nodes?.map((item) => {
            if (item?.trackOrder === 0) {
              objectIdValue = object?.id;
            }
          });
        });
        if (objectIdValue) {
          callTreeMutation(objectIdValue);
        }
      });
    }
  }, [InCompleteuserActionsData, InCompleteuserActionsLoading]);

  useEffect(() => {
    if (!TreesLoading && TreesData) {
      let indexValue = 0;
      const treeFirstAction = TreesData?.tracks?.nodes[
        indexValue
      ]?.objects?.nodes[indexValue]?.type?.tracks?.nodes[
        indexValue
      ]?.trackActions?.nodes?.find((item) => item?.trackOrder === 0);
      if (treeFirstAction) {
        setactionValueId(treeFirstAction?.action?.id);
      }
    }
  }, [TreesData, TreesLoading]);

  const callTreeMutation = async (objectIdValue: any) => {
    await treesCompletion({
      variables: {
        objectId: objectIdValue,
        userId: loggedInUserId,
        userActionId: InCompleteuserActionsData?.userActions?.nodes[0].id,
      },
      refetchQueries: [
        GET_PROGRAM_TRACK_ACTIONS,
        GET_PROGRAM_OBJECT_CARE_ACTIONS,
        INCOMPLETE_USER_ACTIONS,
      ],
    }).then((response) => {
      navigation.navigate("ActionScreenNew", { id: actionId });
    });
  };

  const handleGetStarted = () => {
    setLoadingMutation(true);
    createTree({
      variables: {
        name: treeName,
        photo: selectSpecieImage,
        description: selectSpecieDescription,
        trackId: trackId,
      },
    }).then((res) => {
      addAtributes({
        variables: {
          text: selectedSpecies,
          image: selectSpecieImage,
          description: selectSpecieDescription,
          objectId: get(res, "data.createObject.object.id"),
          attrId: "393ff77f-40d3-55de-93db-0a53969b400b", // species
          valueId: selectedSpeciesId, // which species
        },
      }).then((response) => {
        getProgramTreeCare({
          variables: {
            trackId,
            userId: loggedInUserId,
            orgId: ownerId,
            typeId: trackTypeData?.id,
          },
        });
        completeUserAction({
          variables: { userActionItemId: id },
          refetchQueries: [
            GET_PROGRAM_TRACK_ACTIONS,
            GET_All_Track_and_Action,
            FILTERD_TRACKS_ACTION_LIST,
            GET_ALL_ACTIONS,
          ],
        }).then((respons) => {});
        (async () => {
          await AsyncStorage.setItem(
            "TREE_ID",
            res?.data?.createObject?.object?.id
          );
        })();
      });
    });
  };

  const handleButton = () => {
    if (treeName != "" && selectedSpecies != "") return false;
    return true;
  };

  const backNavigation = () => {
    navigation.goBack();
  };

  const handleOwnerLink = useCallback(() => {
    if (urlLink) {
      navigation.navigate("WebView", {
        uri: urlLink,
      });
    }
  }, [urlLink]);
  return (
    <Screen style={styles.mainContainer}>
      <ScrollView contentContainerStyle={styles.container}>
        <TouchableOpacity onPress={backNavigation} style={styles.backButton}>
          <Image
            source={images.backIcon}
            style={{ tintColor: Colors.mainlyGreen }}
          />
        </TouchableOpacity>
        {stepData?.image ? (
          <>
            <Image
              style={styles.image}
              source={{ uri: stepData?.image?.url }}
            />
            <View style={styles.flexDirection}>
              <RegularText style={styles.source}>
                Provided by
                <TouchableOpacity onPress={handleOwnerLink}>
                  <RegularText style={styles.link}>
                    {link ?? "undefined"}
                  </RegularText>
                </TouchableOpacity>
              </RegularText>
            </View>
          </>
        ) : null}
        <View style={styles.content}>
          <View>
            <Markdown style={mdStyles}>
              {stepData?.richDescription ?? ""}
            </Markdown>
            <RegularText style={styles.nameTreeTitle}>
              {LanguageTranslation("name_your_tree", language[0])}
            </RegularText>
            <TextInput
              value={treeName}
              placeholder={LanguageTranslation("name_your_tree", language[0])}
              placeholderTextColor="grey"
              style={{
                borderBottomWidth: 1,
                borderBottomColor: Colors.midGreen,
                paddingTop: 10,
                color: Colors.black,
                paddingBottom: 5,
              }}
              returnKeyType={Platform.OS === "ios" ? "next" : "go"}
              onChangeText={(text) => setTreeName(text)}
            />
            <TouchableOpacity onPress={() => setVisible(true)}>
              <View style={styles.species}>
                <RegularText style={styles.nameTreeTitle}>
                  {LanguageTranslation("species", language[0])}
                </RegularText>
                <ArrowDown />
              </View>
              <TextInput
                value={selectedSpecies}
                placeholder={LanguageTranslation("species", language[0])}
                placeholderTextColor="grey"
                editable={false}
                style={{
                  borderBottomWidth: 1,
                  borderBottomColor: Colors.midGreen,
                  paddingTop: 10,
                  color: Colors.black,
                  paddingBottom: 5,
                }}
              />
            </TouchableOpacity>
            <Modal isVisible={visible} onDismiss={() => setVisible(false)}>
              <View style={styles.modal}>
                <Text style={styles.modalTitle}>Please select a species</Text>
                <Container keyboardShouldPersistTaps="handled">
                  {loading === false && data ? (
                    get(data, "objectType.attrs.nodes[0].values.nodes").map(
                      ({ name, id, photo, description }, key) => (
                        <>
                          <TouchableOpacity
                            style={styles.buttonSelection}
                            key={key}
                            onPress={selectSpecies({
                              description,
                              name,
                              id,
                              photo,
                            })}
                          >
                            <Text style={styles.children}>{name}</Text>
                          </TouchableOpacity>
                          <View
                            style={{
                              borderColor: Colors.warmNaturalType,
                              borderWidth: 0.5,
                            }}
                          />
                        </>
                      )
                    )
                  ) : (
                    <ActivityIndicator color={Colors.warmNaturalType} />
                  )}
                </Container>
              </View>
            </Modal>
          </View>
          <View>
            {loadingMutation && <ActivityIndicator color={Colors.boldBlue} />}
            <Button
              style={styles.button}
              label={
                stepData?.completedButtonText ??
                `${LanguageTranslation("NEXT", language[0])}`
              }
              disabled={handleButton()}
              onPress={handleGetStarted}
            />
          </View>
        </View>
      </ScrollView>
    </Screen>
  );
};

const mdStyles = StyleSheet.create({
  heading2: {
    fontSize: 18,
    lineHeight: 20,
    fontWeight: "700",
    textTransform: "uppercase",
    color: Colors.boldGreenGround,
    letterSpacing: 0.5,
    marginBottom: 0,
  },
  checkbox: {
    paddingBottom: 20,
  },
  heading3: {
    fontSize: 18,
    lineHeight: 20,
    fontWeight: "700",
    color: Colors.primaryGround900,
    letterSpacing: 0.5,
    marginBottom: 0,
  },
  text: {
    fontSize: 16,
    lineHeight: 18,
    fontWeight: "700",
    color: Colors.primaryGround900,
    marginBottom: 0,
  },
});

const styles = StyleSheet.create({
  header: {
    marginVertical: 20,
    marginHorizontal: 20,
  },
  backButton: {
    marginVertical: 26,
  },
  headerTitle: {
    fontSize: 14,
    flex: 1,
    textTransform: "uppercase",
    fontWeight: "bold",
    fontFamily: null,
    textAlign: "center",
    marginEnd: 55,
    marginStart: 5,
    color: Colors.white,
  },
  containerHeader: {
    flexDirection: "row",
  },
  species: {
    marginTop: 13,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  modalTitle: {
    padding: 16,
    fontSize: 20,
    fontWeight: "bold",
    color: "white",
  },
  button: {
    marginVertical: 20,
    backgroundColor: Colors.lightGreen,
  },
  buttonSelection: {
    marginLeft: 16,
    justifyContent: "center",
    height: 60,
  },
  children: {
    fontWeight: "bold",
    color: "white",
  },
  dropStyles: {
    borderColor: "white",
    justifyContent: "flex-end",
    color: "white",
  },
  image: {
    width: "100%",
    height: undefined,
    aspectRatio: 1.7,
    alignSelf: "center",
    resizeMode: "stretch",
    borderTopLeftRadius: 16,
    borderBottomRightRadius: 16,
  },
  nameTreeTitle: {
    color: Colors.lightGreen,
    fontWeight: "bold",
    fontSize: 14,
    lineHeight: 16,
  },
  container: {
    flexGrow: 1,
    marginTop: 40,
    paddingHorizontal: 26,
  },
  mainContainer: {
    backgroundColor: Colors.warmNaturalType,
  },
  flexDirection: {
    flexDirection: "row",
    justifyContent: "flex-end",
  },
  modal: {
    borderRadius: 8,
    backgroundColor: Colors.boldGreenGround,
    height: 600,
  },
  source: {
    color: Colors.black,
    fontSize: 12,
    lineHeight: 22,
    marginRight: 8,
  },
  link: {
    color: Colors.boldBlue,
    textDecorationLine: "underline",
    marginLeft: 5,
  },
  content: {
    flex: 1,
    justifyContent: "space-between",
    paddingTop: 10,
    marginBottom: 30,
  },
});

export default RegisterYourTree;
