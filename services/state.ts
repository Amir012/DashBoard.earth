import { UserAction } from "modules/Actions";
import { atom } from "recoil";

export const newUserActionState = atom<UserAction | null>({
  key: "newActionAnimationContinuation",
  default: null,
});

export const newStateActionsTab = atom({
  key: "ActionsTab",
  default: false,
});

export const ProgramJoin = atom({
  key: "ProgramJoin",
  default: false,
});
export const EWasteCompletion = atom({
  key: "EWasteCompletion",
  default: false,
});
export const OhmConnectCompletion = atom({
  key: "OhmConnect",
  default: false,
});
export const trackingState = atom<
  | {
      mvpTrackId: string;
      eWasteActionId?: string;
      eWasteUserActionid?: string;
      eWasteUserActionExists?: boolean;
      eWasteUserAction?: any;
      OhmConnectActionId?: string;
      OhmConnectUserActionid?: string;
      OhmConnectUserActionExists?: boolean;
      OhmConnectUserAction?: any;
      compostUserAction?: any;
      mvpCompostAction?: any;
      mvpTrackExists?: any;
    }
  | undefined
>({
  key: "trackingState",
  default: undefined,
});
export const newStateSavedTab = atom({
  key: "SavedTab",
  default: false,
});

export const newStateMap = atom({
  key: "Map",
  default: false,
});

export const hasBranchDeepLink = atom({
  key: "hasBranchDeepLink",
  default: false,
});

export const organizationJoin = atom({
  key: "organizationJoin",
  default: false,
});

export const OrganisationsList = atom({
  key: "OrganisationsList",
  default: 0,
});

export const Pages = atom({
  key: "pages",
  default: 1,
});

export const SelectedLanguageString = atom({
  key: "selectedLanguage",
  default: "",
});

export const LoggedInUserId = atom<string | undefined>({
  key: "userId",
  default: undefined,
});
export const compostTrackData = atom({
  key: "compostTrack",
  default: {},
});
export const compostTrackExist = atom({
  key: "compostTrackExist",
  default: false,
});
export const LoggedInUserEmail = atom({
  key: "userEmail",
  default: "",
});

export const ObjectArrayList = atom({
  key: "ObjectArrayList",
  default: null,
});

export const UserSavedLocation = atom({
  key: "location",
  default: {},
});

export const LocaleLeaderGroupName = atom({
  key: "localeLeaderGroupName",
  default: null,
});

export const UserSavedLocationWithBound = atom({
  key: "locationWithBound",
  default: {},
});
export const NonCompostFlow = atom({
  key: "compostFlow",
  default: false,
});
export const locationTypeID = atom({
  key: "locationTypeID",
  default: {},
});
export const partnerTrackAvaiable = atom({
  key: "partnerTrackAvaiable",
  default: {},
});

export const UserSavedBounds = atom({
  key: "boundsLocation",
  default: null,
});

export const MemberShipSource = atom({
  key: "member_ship_source",
  default: "",
});

export const BranchParamsList = atom({
  key: "BranchParams",
  default: {
    //Green peace deep link with org, track and action id
    // orgHomePage: "3853ce85-e466-547d-a4e8-f686dc6f368a",
    // trackId: "dc55373d-3b9d-4bf6-cc9a-498ee0f833b1",
    // actionId: "dc6cd582-0d99-465d-eddb-eb56fef7b751"
    //City Plant deep link with track and action id
    // trackId: 'dc2bb9db-f958-4d35-964b-894fc7ebf7bf',
    // actionId: 'dcecffaa-b98f-4ec1-b457-4a0a3ddeb27c'
    //Zubair Testing track link with track and action id
    // trackId: 'dc025ad0-ae62-445e-dd5f-a75587bbdf10',
    // actionId: 'dc02ffc2-8658-4ed9-6e48-4d8f8837d821'
    //Regression testing track deep link with track and action id
    // trackId: 'dc55749b-3fbc-4f9e-956a-348c51cccd34',
    // actionId: 'dc55da01-1edd-46d9-5e96-bd036a3f7ab6'
    //LA water keeper path 1 track deep link with track and action id
    // trackId: 'dc2b0a75-3934-43f8-728e-377a9abf1dfe',
    // actionId: 'dc93adf6-98ae-431a-6d8d-50ac84199d6f'
    //Surfrider rider track deep link with track and action id
    // trackId: 'dc2bdc6c-6d55-4b3d-a516-4bc790e8039d',
    // actionId: 'dc93d649-05ac-4dfe-331e-8727f7785301'
    // Test the gurdian track deep link with track and action id
    // trackId: 'dcc8601a-0fcb-4302-073d-6bb9c0cd2181',
    // actionId: 'dc59e257-f8dd-4ea3-1fa6-692b46eb49ff'
    // Feture test track deep link with track and action id
    // trackId: 'dc4dcb63-76ed-4f1b-fad7-2027d7f8b106',
    // actionId: 'dc64c6b1-26fc-420c-8ff9-c9c379e8b33f'
    //Prod Track and Action id
    // trackId: 'dc088edc-8932-4131-8ea6-3b77c3abef19',
    // actionId: 'dc085463-6254-46b4-6c2b-5f1b84e2a8d1'
  },
});

export const userActionState = atom({
  key: "actionState",
  default: {},
});

export const PartnerData = atom({
  key: "partnerData",
  default: {},
});

export const LanguageData = atom({
  key: "LanguageVariables",
  default: {},
});

export const AvatarData = atom({
  key: "AvatarData",
  default: {
    url: null,
  },
});

export const setDefaultTabKey = atom({
  key: "tabKey",
  default: false,
});

type Action = {
  userActionItems: (UserAction & { userActionId?: string })[];
  id?: string;
};

type EnergyBill = {
  userActions: Action[];
  id?: string;
  name?: string;
  isRecurring?: boolean;
  rewardAmount?: number;
};

export const setEnergyBill = atom<EnergyBill>({
  key: "EnergyBill",
  default: {
    userActions: [],
  },
});
export const setEWaste = atom({
  key: "EWaste",
  default: {},
});
export const CompostRecoilData = atom({
  key: "Compost",
  default: {},
});
export const UserInfo = atom({
  key: "UserInfo",
  default: {},
});

export const ImpactValue = atom({
  key: "ImpactValue",
  default: null,
});

export const FromYouTab = atom({
  key: "FromYouTab",
  default: false,
});

export const OwnerID = atom({
  key: "ownerId",
  default: null,
});

export const JoinNewPath = atom({
  key: "joinNewPath",
  default: false,
});

export const TrackId = atom({
  key: "trackId",
  default: null,
});

export const TrackTypeData = atom({
  key: "TrackType",
  default: null,
});

export const LocationTypeData = atom({
  key: "LocationType",
  default: null,
});

export const ObjectTypeData = atom({
  key: "ObjectType",
  default: null,
});

export const LocaleLedaerData = atom({
  key: "LocaleLeader",
  default: [],
});

export const actionDetailOpen = atom({
  key: "actionDetailOpen",
  default: false,
});

export const PhotoUploadParams = atom({
  key: "PhotoUploadParams",
  default: {},
});

export const deepLinkModal = atom({
  key: "deepLinkModal",
  default: false,
});
