export type RootStackParamList = {
  AppAutoUpdateScreen: undefined;
  Loading: undefined;
  NiceJob: undefined;
  NiceJobModal: undefined;
  GreatJobOverlay: undefined;
  OnboardingCityScreen: undefined;
  LAThankYouScreen: undefined;
  YardCongratsScreen: undefined;
  NeighborhoodScreen: undefined;
  FormActionScreen: undefined;
  SignIn: {
    backIcon: boolean;
  };
  RegisterYourTree: {
    id: string;
    goal: string;
    fromMap?: boolean;
    stepData: any;
    data: any;
    actionId: string;
    link: string;
    urlLink: string;
    trackId: string;
  };
  RegisterSuccessScreen: undefined;
  PhotoUploadSuccessScreen: undefined;
  GardenRegisterScreen: undefined;
  PhotoUpload: {
    selectMatureTree: any;
    stepDataObject: any;
    paramValues: any;
    simplePhotoUplloading: boolean;
    from: any;
  };
  UpdateUserLocation: undefined;
  ResubmitScreen: undefined;
  SendEmail: undefined;
  ForgotPassword: undefined;
  SignUpSocialScreen: undefined;
  OnboardingScreen1: undefined;
  BetaWelcomeScreen: undefined;
  SignUpBeta: undefined;
  BetaSocialSignUp: undefined;
  CompostSignInScreen: undefined;
  DeleteConfirmationScreen: undefined;
  IndividualPartner: { orgId: string; deepLink: any };
  PathPreview: { previousScreen: boolean; trackId: string; GroupsData: any };
  FormDownload: undefined;
  Root: undefined;
  TrackingRoot: { screen: string };
  PledgeShareScreen: undefined;
  Onboarding1: undefined;
  Onboarding2: undefined;
  Onboarding3: undefined;
  Onboarding4: undefined;
  Onboarding5: undefined;
  NetworkErrorScreen: undefined;
  MoreInfoActionDetail: {
    id: string;
    goal: string;
    fromMap?: boolean;
    stepData: any;
    data: any;
    actionId: string;
    link: string;
    urlLink: string;
  };
  DetailPhotoUpload: {
    simplePhotoUplloading: boolean;
    stepDataObject: any;
    selectMatureTree: any;
    from: string;
    userLocationSetup: any;
  };
  DefaultCongratsScreen: undefined;
  TreeActionScreen: { id: string; goal?: string; fromMap?: boolean };
  ImageUploadScreen: undefined;
  SignUp: {
    alreadyAccount: boolean;
    data: {
      data: {
        location: { lat: string; lng: string };
        neighbourhood_name: string;
      };
    };
  };
  GetEmailScreen: {
    email?: string;
    from?: string;
    locationData: any;
    Social_SignUp_Data: any;
    data: any;
  };
  WelcomeScreen: undefined;
  UserInterests: undefined;
  GetStarted: undefined;
  ProgramsDetail: undefined;
  ActionScreenNew: {
    id: string;
    goal?: string;
    fromMap?: boolean;
    from?: string;
  };
  EWasteActionScreen: undefined;
  Learn: undefined;
  PartnerWebView: undefined;
  ExploreWebView: undefined;
  WebViewEWaste: undefined;
  OnboardingScreenFirst: undefined;
  OnboardingScreenSecond: undefined;
  OnboardingLetsGo: undefined;
  PledgeScreen: undefined;
  ProgramCongrats: undefined;
  CommitCareScreen: {
    commitToCareData: any;
    setVisible: any;
    onPress: any;
    onPressBack: any;
  };
  YardRightTree: {
    infoData: any;
    setVisible: any;
    onPressBack: any;
    onPress: any;
  };
  YardAvailableTrees: {
    choiceValue: any;
    questionId: any;
    label: any;
    clearSelection: any;
    species: any;
    onPress: any;
    setVisible: any;
  };
  AppUpdateScreen: undefined;
  WebView: { uri: string; key?: string };
  ExploreActionScreen: undefined;
  ExplorePathScreen: undefined;
  PartnerDetailScreen: { orgId: string; deepLink: any };
  UserProfile: undefined;
  ActionCompleted: undefined;
  CompostOnboardingForkScreen: undefined;
  CompostOnboardingNo1Screen: undefined;
  CompostOnboardingNo2Screen: undefined;
  CompostOnboardingNo3Screen: undefined;
  CompostOnboardingYes1Screen: undefined;
  CompostOnboardingYes2Screen: undefined;
  EWasteOnboardingForkScreen: undefined;
  EWasteOnboardingNoScreen: undefined;
  EWasteOnboardingYesScreen: undefined;
  EWasteMapScreen: undefined;
  OhmOnboarding1Screen: undefined;
  TransitOnBoarding: undefined;
  PlantBasedOnboarding: undefined;
  NoPlantBasedScreen: undefined;
  YesPlantBasedScreen: undefined;
  OhmOnboarding2Screen: undefined;
  OhmOnboarding3Screen: undefined;
  OhmConnectStepsScreen: undefined;
  OhmConnectWebviewScreen: { url: string };
  OhmImageUploadScreen: {
    userAction: {
      id: string;
      userId: string;
      trackId: string;
      actionId: string;
      complete: boolean;
      actionCompleteDate: string;
      userActionItems: {
        id: string;
        userActionId: string;
        actionItemId: string;
        complete: boolean;
      }[];
    };
  };
  FullScreenMap: undefined;
};
