import { UserAction } from 'modules/Actions';
import { atom } from 'recoil';

export const newUserActionState = atom<UserAction | null>({
  key: 'newActionAnimationContinuation',
  default: null,
});

export const newStateActionsTab = atom({
  key: 'ActionsTab',
  default: false,
});

export const newStateSavedTab = atom({
  key: 'SavedTab',
  default: false,
});

export const newStateMap = atom({
  key: 'Map',
  default: false,
});

export const hasBranchDeepLink = atom({
  key: 'hasBranchDeepLink',
  default: false,
});

export const OrganisationsList = atom({
  key: 'OrganisationsList',
  default: 0,
});

export const Pages = atom({
  key: 'pages',
  default: 1,
});

export const LoggedInUserId = atom({
  key: 'userId',
  default: '',
});

export const ObjectArrayList = atom({
  key: 'ObjectArrayList',
  default: null,
});

export const UserSavedLocation = atom({
  key: 'location',
  default: {},
});

export const UserSavedBounds = atom({
  key: 'boundsLocation',
  default: null,
});

export const BranchParamsList = atom({
  key: 'BranchParams',
  default: {},
});

export const userActionState = atom({
  key: true,
  default: {},
});

export const LanguageData = atom({
  key: 'LanguageVariables',
  default: {},
});

export const UserInfo = atom({
  key: 'UserInfo',
  default: {},
});

export const ImpactValue = atom({
  key: 'ImpactValue',
  default: null,
});

export const FromYouTab = atom({
  key: 'FromYouTab',
  default: false,
});

export const OwnerID = atom({
  key: 'ownerId',
  default: null,
});

export const TrackId = atom({
  key: 'trackId',
  default: null,
});

export const TrackTypeData = atom({
  key: 'TrackType',
  default: null,
});

export const LocationTypeData = atom({
  key: 'LocationType',
  default: null,
});

export const ObjectTypeData = atom({
  key: 'ObjectType',
  default: null,
});

export const LocaleLedaerData = atom({
  key: 'LocaleLeader',
  default: null,
});

export const PhotoUploadParams = atom({
  key: 'PhotoUploadParams',
  default: {},
});

export const deepLinkModal = atom({
  key: 'deepLinkModal',
  default: false,
});
