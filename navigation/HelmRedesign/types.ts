import { GetCurrentUserQuery } from "graphql/__generated__/apiClient1/graphql";

export type RootStackParamList = {
  AppUpdateScreen: undefined;
  OTAUpdateScreen: undefined;
  LoadingScreen: undefined;
  BottomNavigation: {
    homeLabel: string;
    partnersLabel: string;
    trackLabel: string;
    discoverLabel: string;
    profileLabel: string;
  };

  NetworkErrorScreen: undefined;
  ForgotPassword: undefined;
  BetaSocialSignUp: undefined;

  Onboarding1: undefined;
  Onboarding2: undefined;
  OnboardingCityScreen: undefined;
  LAThankYouScreen: undefined;
  CompostSignInScreen: undefined;
  Onboarding3: undefined;
  Onboarding4: undefined;
  Welcome1: undefined;
  Welcome2: undefined;
  ChooseAuthentication: undefined;
  EmailAuthentication: undefined;
  EmailSignup: undefined;
  WebView: undefined;

  TransitActionNavigation: {
    id: string;
    trackId: string;
  };

  CompostActionNavigation: {
    id: string;
    trackId: string;
  };

  EWasteActionNavigation: {
    id: string;
    trackId: string;
    screen?: keyof EWasteNavigatorParamList;
    userActionItemId?: string;
  };

  OHMActionNavigation: {
    screen?: keyof OHMNavigatorParamList;
    userActionItemId?: string;
    id: string;
    trackId: string;
  };

  PlantBasedNavigation: {
    id: string;
    trackId: string;
  };

  NiceWorkModal: {
    heading: string;
    count: number;
    prizeCardTitle: string;
    prizeCardDescription: string;
    buttonText: string;
    imageUrl?: string;
  };
};

export type BottomTabParamList = {
  HomeTab: undefined;
  PartnersTab: undefined;
  TrackTab: undefined;
  DiscoverTab: undefined;
  ProfileTab: undefined;
};

export type ProfileNavigatorParamList = {
  Profile: undefined;
  ResetPasswordScreen: undefined;
  AccountDeletionScreen: undefined;
  DeleteQueryScreen: undefined;
  DeleteConfirmationScreen: undefined;
  userAvatarScreen: {
    userImpactData?: GetCurrentUserQuery;
    loggedInUserId?: string;
  };
};

export type TransitNavigatorParamList = {
  Onboarding: {
    id: string;
    trackId: string;
  };
};

export type PlantBasedNavigatorParamList = {
  OnboardingFirstScreen: {};
  OnboardingNoScreen: {};
  OnboardingYesScreen: {};
};

export type CompostNavigatorParamList = {
  Start: {
    id: string;
    trackId: string;
  };
  Yes1: undefined;
  Yes2: { id?: string; trackId?: string };
  No1: undefined;
  No2: undefined;
  No3: {
    id?: string;
    trackId?: string;
  };
};

export type EWasteNavigatorParamList = {
  EWasteOnboarding1: undefined;
  EWasteNoOnboarding: {
    id?: string;
    trackId?: string;
  };
  EWasteYesOnboarding: {
    id?: string;
    trackId?: string;
  };
  EWasteActionScreen: {
    userActionItemId: string;
  };
  EWasteWebViewScreen: undefined;
  EWasteMapScreen: undefined;
  EWasteImageUploadScreen: {
    userActionItemId: string;
  };
};

export type OHMNavigatorParamList = {
  OHMOnboarding1: undefined;
  OHMOnboarding2: undefined;
  OHMOnboarding3: {
    id?: string;
    trackId?: string;
  };
  OHMActionScreen: {
    userActionItemId: string;
  };
  OhmConnectWebviewScreen: undefined;
  OhmImageUploadScreen: {
    userActionItemId: string;
  };
};
