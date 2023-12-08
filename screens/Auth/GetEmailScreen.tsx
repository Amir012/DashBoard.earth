import { SafeAreaView, ScrollView, Text } from "react-native";
import React, { useEffect, useRef, useState } from "react";
import Header from "components/Header";
import Colors from "constants/Colors";
import TitleText from "components/TitleText";
import { LanguageTranslation } from "utils/LanguageData";
import { styles } from "./styles";
import { useRecoilValue } from "recoil";
import {
  LanguageData,
  LocationTypeData,
  LoggedInUserEmail,
  LoggedInUserId,
  NonCompostFlow,
  compostTrackData,
  compostTrackExist,
  partnerTrackAvaiable,
} from "services/state";
import Input from "components/Input";
import { TextInput } from "react-native-paper";
import Button from "components/Button";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { storageService } from "services/storage";
import LogRocket from "@logrocket/react-native";
import {
  CREATE_USER_SETTINGS_AND_PROFILE,
  CREATE_USER_SETTINGS_AND_PROFILE_FOR_COMPOST,
  Create_User_Characteristic,
  GET_USER_ADDRESS,
  LoginResponse,
  SOCIAL_LOGIN_NEW,
  USER_ID,
} from "modules/Auth";
import { useApolloClient, useLazyQuery, useMutation } from "@apollo/client";
import {
  ADD_USER_TO_PROGRAM,
  AVAILABLE_PATH,
  GET_USER_JOINED_AND_COMPOST_TRACK,
  GET_USER_JOINED_TRACKS,
  GET_USER_LOCATION,
} from "modules/Program";
import { analytics } from "services/analytics";
import { BranchParamsList } from "services/state";
import { useSetRecoilState } from "recoil";
import {
  CREATE_MEMBERSHIP_MUTATION,
  CREATE_USER_LOCATION,
  GET_ORGANIZATION,
} from "modules/Actions";
import LoadingButton from "components/LoadinButton";
import { isNameValid } from "./helpers";
import { analyticsService } from "./../../services/analytics";
import { useUserSettings } from "context/UserProvider";
import { callBranchWithoutVariable } from "utils/Branch";

interface Props {
  navigation: any;
  route: any;
}

const GetEmailScreen: React.FC<Props> = ({ navigation, route }) => {
  const language = useRecoilValue(LanguageData);
  const emailRef = useRef<HTMLButtonElement>(null);
  const nonCompostFlow = useRecoilValue(NonCompostFlow);
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const locationTypeData: any = useRecoilValue(LocationTypeData);
  const [createUserLocation] = useMutation(CREATE_USER_LOCATION);
  const setCompostTrack = useSetRecoilState(compostTrackExist);
  const [firstNameError, setFirstNameError] = useState<string | undefined>(
    undefined
  );
  const [lastNameError, setLastNameError] = useState<string | undefined>(
    undefined
  );
  const lastNameRef = useRef<HTMLButtonElement>(null);
  const firstNameRef = useRef<HTMLButtonElement>(null);
  const [loading, setLoading] = useState(false);
  const [userId, setUserId] = useState("");
  const [errorMessage, setErrorMessage] = useState<any>("");
  const client = useApolloClient();
  const credential = route?.params?.Social_SignUp_Data;
  const compostMVP = route?.params?.compsotMVP;
  const setPartnerTrackAvaiable = useSetRecoilState(partnerTrackAvaiable);
  const ParamsList: any = useRecoilValue(BranchParamsList);
  const [socialRegister, { data: SocialResponse, error: SocialError }]: any =
    useMutation<LoginResponse>(SOCIAL_LOGIN_NEW);
  const setCompostTrackData = useSetRecoilState(compostTrackData);
  const { data } = route?.params?.data;
  const [userAddress] = useLazyQuery(GET_USER_ADDRESS, {
    fetchPolicy: "network-only",
  });
  const [charactertistic] = useMutation(Create_User_Characteristic);
  const [availablePath, { data: availAblePartnerTrack }] = useLazyQuery(
    AVAILABLE_PATH,
    {
      fetchPolicy: "network-only",
    }
  );
  const [getCompostAndJoinedTrack, { data: compostTrack }] = useLazyQuery(
    GET_USER_JOINED_AND_COMPOST_TRACK,
    {
      fetchPolicy: "no-cache",
    }
  );
  const { syncTimezone } = useUserSettings();

  const [createUserMembershipForComposttrack] =
    useMutation(ADD_USER_TO_PROGRAM);

  const [createMembership] = useMutation(CREATE_MEMBERSHIP_MUTATION);
  const [createUserSettings] = useMutation<unknown>(
    CREATE_USER_SETTINGS_AND_PROFILE
  );

  const [createUserSettingsForCompost] = useMutation<unknown>(
    CREATE_USER_SETTINGS_AND_PROFILE_FOR_COMPOST
  );
  const setUserEmail = useSetRecoilState(LoggedInUserEmail);
  const setUserID = useSetRecoilState(LoggedInUserId);
  const [disable, setDisable] = useState(true);

  const validateEmail = () => {
    return String(email)
      .toLowerCase()
      .match(
        /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
      );
  };

  const [getUserLocation, { data: locationData }] = useLazyQuery(
    GET_USER_LOCATION,
    {
      fetchPolicy: "no-cache",
    }
  );

  useEffect(() => {
    if (SocialResponse) {
      (async () => {
        await getUserLocation({
          variables: {
            userId: SocialResponse?.socialSignon?.result?.apitoken?.userId,
          },
        });
        await userAddress({
          variables: {
            userId: SocialResponse?.socialSignon?.result?.apitoken?.userId,
          },
        });
      })();
    }
  }, [SocialResponse]);

  useEffect(() => {
    if (SocialError) {
      if (SocialError?.toString() === "Error: SOCIALID_EXISTS_DIFF_EMAIL") {
        setErrorMessage(
          "This Social Id is already associated with another email"
        );
        setLoading(false);
      } else if (
        SocialError?.toString() === "EMAIL_EXISTS_DIFF_SOCIALTYPE_APPLE"
      ) {
        setErrorMessage(
          "This Social Id is already associated with another email"
        );
        setLoading(false);
      } else if (
        SocialError?.toString() === "Error: EMAIL_EXISTS_DIFF_SOCIALTYPE_APPLE"
      ) {
        setErrorMessage(
          "This Social Id is already associated with another email"
        );
        setLoading(false);
      } else if (
        SocialError?.toString() === "Error: EMAIL_EXISTS_DIFF_SOCIALTYPE_GOOGLE"
      ) {
        setErrorMessage("This Social Id is already associated with Google");
        setLoading(false);
      } else if (
        SocialError?.toString() ===
        "Error: EMAIL_EXISTS_DIFF_SOCIALTYPE_FACEBOOK"
      ) {
        setErrorMessage("This Social Id is already associated with Facebook");
        setLoading(false);
      }
    }
  }, [SocialError]);

  useEffect(() => {
    const notFilled =
      email?.length === 0 || firstName?.length === 0 || lastName?.length === 0;
    setDisable(notFilled);
  }, [email, firstName, lastName]);

  const handleNext = () => {
    if (!isNameValid(firstName)) {
      setFirstNameError("Name is too long");
      return;
    }
    if (!isNameValid(lastName)) {
      setLastNameError("Name is too long");
      return;
    }
    if (validateEmail()) {
      setLoading(true);
      socialRegister({
        variables: {
          email: email,
          socialType: "APPLE",
          socialid: credential?.user,
        },
      }).then(async (response: any) => {
        await storageService.setAccessToken(
          response?.data?.socialSignon?.result?.apitoken?.accessToken
        );
        await storageService.setUserId(
          response?.data?.socialSignon?.result?.apitoken?.userId
        );
        syncTimezone();
      });
    } else {
      setErrorMessage("Please enter valid email");
    }
  };

  useEffect(() => {
    if (locationData) {
      availablePath({
        variables: {
          location: {
            type: "Point",
            coordinates: locationData?.userSettings?.nodes[0]?.location?.geojson
              ?.coordinates || [0, 0],
          },
        },
      });
    }
  }, [locationData]);

  useEffect(() => {
    if (availAblePartnerTrack) {
      successCallFun(SocialResponse, email, firstName, lastName);
    }
  }, [availAblePartnerTrack]);

  const successCallFun = async (
    response: any,
    userEmail: any,
    firstName: any,
    lastName: any
  ) => {
    (async () => {
      if (response) {
        const localStoreLanguage = await AsyncStorage.getItem("Language");
        const userId = response?.socialSignon?.result?.apitoken?.userId;

        analyticsService.setCioUserProfile(userId, {
          language_code: localStoreLanguage ?? "",
          first_name: firstName,
          last_name: lastName,
          email: userEmail,
        });
        analyticsService.setMixpanelUserId(userId, {});
        analyticsService.setMixpanelUserProfile({
          first_name: firstName,
          last_name: lastName,
          language_code: localStoreLanguage,
          $email: email,
          date: new Date().toDateString(),
        });
        analyticsService.track({
          event: "onboarding_account_created",
          eventProperties: {
            authentication_source: "Apple",
          },
          userId: userId,
        });
        callBranchWithoutVariable("onboarding_account_created");
      }
      if (ParamsList?.orgId) {
        createMembership({
          variables: {
            actorId: response?.socialSignon?.result?.apitoken?.userId,
            entityId: ParamsList?.data?.orgId || ParamsList?.orgId,
          },
          refetchQueries: [GET_ORGANIZATION],
        }).then((res) => {
          if (res?.data?.createMembership?.membership?.entity?.displayName) {
            analytics
              .getPeople()
              .union("org_memberships", [
                res?.data?.createMembership?.membership?.entity?.displayName,
              ]);
          }
        });
      }
      signUpSuccess(response, userEmail, firstName, lastName);
    })();
  };

  const signUpSuccess = (
    response: any,
    userEmail: any,
    firstName: any,
    lastName: any
  ) => {
    (async () => {
      if (response) {
        let neighborhood =
          data?.neighbourhood_name || route?.params?.data?.neighborhood_name;
        const { userId, accessToken } =
          response?.socialSignon?.result?.apitoken;
        setUserId(userId);
        setUserID(userId);
        setUserEmail(userEmail);
        await storageService.setAccessToken(accessToken);
        await storageService.setUserId(userId);

        await AsyncStorage.setItem("USER_EMAIL", userEmail);
        let climate_interset: any = await storageService.getClimateInterest();
        climate_interset = JSON.parse(climate_interset);
        client.writeQuery({
          query: USER_ID,
          data: { getCurrentUserId: userId },
        });
        let location: any = await AsyncStorage.getItem("LOCATION");
        location = JSON.parse(location);
        let typeId = locationTypeData?.find(
          (locationType: any) => locationType?.name === "home"
        );
        if (response?.socialSignon?.result?.isNewUser) {
          const displayName = `${firstName} ${lastName
            ?.charAt(0)
            .toUpperCase()}`;
          let userSettingMutation: any = createUserSettings;
          let dataObj: any = {
            userId,
            displayName: displayName || "",
            firstName: firstName || "",
            lastName: lastName || "",
            location: {
              type: "Point",
              coordinates: [location?.lat, location?.lng],
            },
            neighborhood: neighborhood || "",
          };
          if (compostMVP) {
            userSettingMutation = createUserSettingsForCompost;
            dataObj = {
              userId,
              displayName: displayName || "",
              firstName: firstName || "",
              lastName: lastName || "",
            };
          }
          await userSettingMutation({
            variables: dataObj,
          }).then(async (res: any) => {
            analytics.identify(userId);
            analytics.alias("create_alias", userId);
            analytics.getPeople().set({
              first_name: firstName,
              last_name: lastName,
              $email: userEmail,
              date: new Date().toDateString(),
            });
            await AsyncStorage.setItem(
              "ID",
              res?.data?.createUserSetting?.userSetting?.id
            );
            if (typeId) {
              await createUserLocation({
                variables: {
                  location: {
                    type: "Point",
                    coordinates: [location?.lat, location?.lng],
                  },
                  userId: userId,
                  name: typeId?.name,
                  typeId: typeId?.id,
                },
              });
            }
            await charactertistic({
              variables: {
                userId: userId,
                climateInterest: climate_interset,
              },
            });
            LogRocket.identify(userId, {
              name: firstName,
              email: userEmail,
            });
            if (compostMVP) {
              getCompostTrackFun(userId);
            } else {
              navigation.reset({
                index: 0,
                routes: [{ name: "Root" }],
              });
            }
          });
        } else {
          if (availAblePartnerTrack?.tracks?.totalCount > 0) {
            LogRocket.identify(userId, {
              name: firstName,
              email: userEmail,
            });
            setPartnerTrackAvaiable(true);
          } else {
            setPartnerTrackAvaiable(false);
          }
          if (compostMVP) {
            getCompostTrackFun(userId);
          } else {
            navigation.reset({
              index: 0,
              routes: [{ name: "Root" }],
            });
          }
        }
      }
    })();
    setLoading(false);
  };

  const getCompostTrackFun = (userId: any) => {
    // if (nonCompostFlow === true) {
    //   alert('if flow');
    //   navigation.navigate("CompostRoot", {
    //     screen: "Explore",
    //   });
    // } else {
      // alert('else flow');
      getCompostAndJoinedTrack({
        variables: {
          userId: userId,
          datatag: ["compost-mvp"],
        },
      });
    // }
  };

  const createTrackMembership = (trackId: any) => {
    createUserMembershipForComposttrack({
      variables: {
        trackId,
        userId: userId,
        joinedAt: new Date(),
      },
      refetchQueries: [GET_USER_JOINED_TRACKS],
    }).then((response: any) => {
      analyticsService.setMixpanelUserProfile({
        enrolled_in_MVP: true,
      });
      analyticsService.setCioUserProfile(userId, {
        enrolled_in_MVP: true,
        email: email,
      });
      analyticsService.track({
        event: "enrolled_in_MVP",
        userId,
      });
      setCompostTrack(true);
      navigation.reset({
        index: 0,
        routes: [{ name: "CompostRoot" }],
      });
    });
  };

  useEffect(() => {
    if (compostTrack?.tracks?.nodes?.length > 0) {
      setCompostTrackData(compostTrack);
      const idExist = compostTrack?.userTracks?.nodes.find(
        (item: any) => compostTrack?.tracks?.nodes[0]?.id === item?.trackId
      );
      storageService.setCompostMVP("true");
      if (!idExist) {
        if (nonCompostFlow === true) {
          setCompostTrack(false);
          navigation.navigate("CompostRoot", {
            screen: "Explore",
          });
        } else {
          createTrackMembership(compostTrack?.tracks?.nodes[0]?.id);
        }
      } else {
        setCompostTrack(true);
        navigation.reset({
          index: 0,
          routes: [{ name: "CompostRoot" }],
        });
      }
    }
  }, [compostTrack]);

  return (
    <SafeAreaView style={styles.Container}>
      <ScrollView>
        <Header
          customBack={() => navigation.goBack()}
          showBackButton
          titleStyle={{ color: Colors.mainlyGreen }}
        />
        <TitleText style={styles.WelcomText}>
          {LanguageTranslation("WELCOME", language)}
        </TitleText>

        <Text style={styles.messageText}>
          We require a valid email address to create an account, but Apple did
          not provide one. Please enter an email address to proceed.
        </Text>
        <Input
          errorContainer={{ marginLeft: 11 }}
          label={LanguageTranslation("FIRST_NAME", language)}
          error={firstNameError}
          colorProp={Colors.primaryGround900}
          value={firstName}
          autoFocus={true}
          ref={firstNameRef}
          inputStyle={styles.textInput}
          onChangeText={setFirstName}
          returnKeyType="next"
          onSubmitEditing={() => lastNameRef?.current?.focus()}
          textContentType="givenName"
        />
        <Input
          errorContainer={{ marginLeft: 11 }}
          label={LanguageTranslation("LAST_NAME", language)}
          error={lastNameError}
          colorProp={Colors.primaryGround900}
          ref={lastNameRef}
          inputStyle={styles.textInput}
          value={lastName}
          onChangeText={setLastName}
          returnKeyType="next"
          onSubmitEditing={() => emailRef?.current?.focus()}
          textContentType="familyName"
        />
        <Input
          right={
            <TextInput.Icon
              name={"email"}
              color={errorMessage !== "" ? Colors.error : Colors.iconGray}
            />
          }
          label={LanguageTranslation("EMAIL", language)}
          value={email}
          onChangeText={(e) => {
            setEmail(e);
            if (errorMessage !== "") {
              setErrorMessage("");
            }
          }}
          textContentType="emailAddress"
          keyboardType="email-address"
          autoCapitalize="none"
          inputStyle={styles.textInput}
          colorProp={errorMessage !== "" ? Colors.error : Colors.iconGray}
          outlineProp={errorMessage !== "" ? Colors.error : Colors.iconGray}
          error={errorMessage !== "" ? errorMessage : null}
          errorContainer={{ marginLeft: 11 }}
        />
      </ScrollView>
      {loading ? (
        <LoadingButton containerStyle={[styles.button, { marginBottom: 25 }]} />
      ) : (
        <Button
          style={[styles.button, { marginBottom: 25 }]}
          type="primary"
          labelStyle={styles.buttonText}
          label={"Create Account"}
          onPress={handleNext}
          disabled={disable}
        />
      )}
    </SafeAreaView>
  );
};
export default GetEmailScreen;
