import {
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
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
  partnerTrackAvaiable,
} from "services/state";
import Input from "components/Input";
import { TextInput } from "react-native-paper";
import Button from "components/Button";
import { useSegment } from "hooks/useSegment";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ACCESS_TOKEN } from "services/storage";
import LogRocket from "@logrocket/react-native";
import {
  CREATE_USER_SETTINGS_AND_PROFILE,
  Create_User_Characteristic,
  GET_USER_ADDRESS,
  LoginResponse,
  SOCIAL_LOGIN_NEW,
  USER_ID,
} from "modules/Auth";

import { useApolloClient, useLazyQuery, useMutation } from "@apollo/client";
import {
  AVAILABLE_PATH,
  GET_USER_EMAIL,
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
import { callBranchWithoutVariable } from "./component/BranchEvent";
interface Props {
  navigation: any;
  route: any;
}

const GetEmailScreen: React.FC<Props> = ({ navigation, route }) => {
  const language = useRecoilValue(LanguageData);
  const emailRef = useRef<HTMLButtonElement>(null);
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const locationTypeData = useRecoilValue(LocationTypeData);
  const [createUserLocation] = useMutation(CREATE_USER_LOCATION);
  const [firstNameError, setFirstNameError] = useState<string | undefined>(
    undefined
  );
  const [lastNameError, setLastNameError] = useState<string | undefined>(
    undefined
  );
  const lastNameRef = useRef<HTMLButtonElement>(null);
  const firstNameRef = useRef<HTMLButtonElement>(null);
  const [loading, setLoading] = useState(false);
  const [appleLoading, setAppleLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<any>("");
  const client = useApolloClient();
  const credential = route?.params?.Social_SignUp_Data;
  const { Segment } = useSegment();
  const setPartnerTrackAvaiable = useSetRecoilState(partnerTrackAvaiable);
  const ParamsList: any = useRecoilValue(BranchParamsList);
  const [socialRegister, { data: SocialResponse, error: SocialError }]: any =
    useMutation<LoginResponse>(SOCIAL_LOGIN_NEW);
  const [userAddress, { data: userAddressData, error: userAddressError }] =
    useLazyQuery(GET_USER_ADDRESS, {
      fetchPolicy: "network-only",
    });
  const [
    charactertistic,
    { data: characteristicResponse, error: characteristicError },
  ] = useMutation(Create_User_Characteristic);
  const [availablePath, { data: availAblePartnerTrack, error }] = useLazyQuery(
    AVAILABLE_PATH,
    {
      fetchPolicy: "network-only",
    }
  );
  const [createMembership] = useMutation(CREATE_MEMBERSHIP_MUTATION);
  const [getUserEmail, { data: userEmail }] = useLazyQuery(GET_USER_EMAIL, {
    fetchPolicy: "no-cache",
  });
  const [createUserSettings] = useMutation<unknown>(
    CREATE_USER_SETTINGS_AND_PROFILE
  );
  const setUserEmail = useSetRecoilState(LoggedInUserEmail);
  const setUserID = useSetRecoilState(LoggedInUserId);

  const validateEmail = () => {
    return String(email)
      .toLowerCase()
      .match(
        /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
      );
  };

  const [getUserLocation, { data: locationData, loading: locationLoading }] =
    useLazyQuery(GET_USER_LOCATION, {
      fetchPolicy: "no-cache",
    });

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
        await getUserEmail({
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
          "This Social Id is already associated with other email"
        );
        setLoading(false);
      } else if (
        SocialError?.toString() === "EMAIL_EXISTS_DIFF_SOCIALTYPE_APPLE"
      ) {
        setErrorMessage(
          "This Social Id is already associated with other email"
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

  const notFilled =
    email?.length === 0 || firstName?.length === 0 || lastName?.length === 0;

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
        await AsyncStorage.setItem(
          ACCESS_TOKEN,
          response?.data?.socialSignon?.result?.apitoken?.accessToken
        );
        await AsyncStorage.setItem(
          "USER_ID",
          response?.data?.socialSignon?.result?.apitoken?.userId
        );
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
        analytics.track("onboarding_account_created", {
          distinct_id: response?.socialSignon?.result?.apitoken?.userId,
          language_code: localStoreLanguage ? localStoreLanguage : "",
          email: userEmail,
          authentication_source: "Apple",
        });
        Segment?.cio?.track(response?.socialSignon?.result?.apitoken?.userId, {
          name: "onboarding_account_created",
          data: {
            email: userEmail,
            language_code: localStoreLanguage ? localStoreLanguage : "",
            authentication_source: "Apple",
          },
        });
        Segment?.cio?.identify(
          response?.socialSignon?.result?.apitoken?.userId,
          {
            language_code: localStoreLanguage,
            email: userEmail || "",
          }
        );
        analytics.getPeople().set({
          language_code: localStoreLanguage,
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
        const { userId, accessToken } =
          response?.socialSignon?.result?.apitoken;
        Segment?.cio?.identify(userId, {
          first_name: firstName,
          last_name: lastName,
          email: userEmail,
        });
        setUserID(userId);
        setUserEmail(userEmail);
        await AsyncStorage.setItem(ACCESS_TOKEN, accessToken);
        await AsyncStorage.setItem("USER_ID", userId);
        await AsyncStorage.setItem("USER_EMAIL", userEmail);
        let climate_interset: any = await AsyncStorage.getItem(
          "climiate_interset"
        );
        climate_interset = JSON.parse(climate_interset);
        client.writeQuery({
          query: USER_ID,
          data: { getCurrentUserId: userId },
        });
        let location = await AsyncStorage.getItem("LOCATION");
        location = JSON.parse(location);
        let typeId = locationTypeData?.find(
          (locationType: any) => locationType?.name === "home"
        );
        if (response?.socialSignon?.result?.isNewUser) {
          const displayName = `${firstName} ${lastName
            ?.charAt(0)
            .toUpperCase()}`;
          await createUserSettings({
            variables: {
              userId,
              displayName: displayName || "",
              firstName: firstName || "",
              lastName: lastName || "",
              location: {
                type: "Point",
                coordinates: [location?.lat, location?.lng],
              },
            },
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
            navigation.reset({
              index: 0,
              routes: [{ name: "Root" }],
            });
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
          navigation.replace("Root");
        }
      }
    })();
    setLoading(false);
    setAppleLoading(false);
  };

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
          disabled={notFilled}
        />
      )}
    </SafeAreaView>
  );
};

export default GetEmailScreen;
