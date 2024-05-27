/* eslint-disable */
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  /** A date-time string at UTC, such as 2019-12-03T09:54:33Z, compliant with the date-time format. */
  DateTime: { input: any; output: any; }
  /** The `JSON` scalar type represents JSON values as specified by [ECMA-404](http://www.ecma-international.org/publications/files/ECMA-ST/ECMA-404.pdf). */
  JSON: { input: any; output: any; }
  /** The `Upload` scalar type represents a file upload. */
  Upload: { input: any; output: any; }
};

export type Action = {
  __typename?: 'Action';
  activityFeedText?: Maybe<Scalars['String']['output']>;
  alreadyCompletedActionText?: Maybe<Scalars['String']['output']>;
  bounds?: Maybe<Scalars['JSON']['output']>;
  callToAction?: Maybe<Scalars['String']['output']>;
  completedActionText?: Maybe<Scalars['String']['output']>;
  completionImage?: Maybe<Scalars['JSON']['output']>;
  completionRichText?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  createdBy?: Maybe<Scalars['String']['output']>;
  dataTags?: Maybe<Array<Scalars['String']['output']>>;
  description?: Maybe<Scalars['String']['output']>;
  discoveryDescription?: Maybe<Scalars['String']['output']>;
  discoveryHeader?: Maybe<Scalars['String']['output']>;
  enableNotifications?: Maybe<Scalars['Boolean']['output']>;
  enableNotificationsText?: Maybe<Scalars['String']['output']>;
  endDate?: Maybe<Scalars['DateTime']['output']>;
  groupId?: Maybe<Scalars['String']['output']>;
  id: Scalars['String']['output'];
  isApproved?: Maybe<Scalars['Boolean']['output']>;
  isPrivate?: Maybe<Scalars['Boolean']['output']>;
  isPublished?: Maybe<Scalars['Boolean']['output']>;
  isRecurring?: Maybe<Scalars['Boolean']['output']>;
  limitedToLocation?: Maybe<Scalars['Boolean']['output']>;
  localeString?: Maybe<ActionLanguageVariation>;
  location?: Maybe<Scalars['JSON']['output']>;
  locationRadius?: Maybe<Scalars['String']['output']>;
  minimumGroupMembers?: Maybe<Scalars['Float']['output']>;
  minimumGroupUnitAmount?: Maybe<Scalars['String']['output']>;
  minimumGroupUnitId?: Maybe<Scalars['String']['output']>;
  minimumGroupUnitType?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  notificationObjectTemplate?: Maybe<Scalars['String']['output']>;
  notificationText?: Maybe<Scalars['String']['output']>;
  objectTypeId?: Maybe<Scalars['String']['output']>;
  oncePerObject?: Maybe<Scalars['Boolean']['output']>;
  ownerId?: Maybe<Scalars['String']['output']>;
  photo?: Maybe<Scalars['JSON']['output']>;
  recurringInterval?: Maybe<IntervalType>;
  reputationAmount?: Maybe<Scalars['String']['output']>;
  rewardAmount?: Maybe<Scalars['Float']['output']>;
  rewardAmountText?: Maybe<Scalars['String']['output']>;
  rewardId?: Maybe<Scalars['String']['output']>;
  search?: Maybe<Scalars['String']['output']>;
  selfVerifiable?: Maybe<Scalars['Boolean']['output']>;
  shareImage?: Maybe<Scalars['JSON']['output']>;
  slug?: Maybe<Scalars['String']['output']>;
  startDate?: Maybe<Scalars['DateTime']['output']>;
  tags?: Maybe<Array<Scalars['String']['output']>>;
  timeRequired?: Maybe<Scalars['String']['output']>;
  title?: Maybe<Scalars['String']['output']>;
  titleObjectTemplate?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
  updatedBy?: Maybe<Scalars['String']['output']>;
  url?: Maybe<Scalars['String']['output']>;
  userActions?: Maybe<Array<UserAction>>;
  verificationRewardAmount?: Maybe<Scalars['String']['output']>;
  verifyRewardId?: Maybe<Scalars['String']['output']>;
};

export type ActionDetail = {
  __typename?: 'ActionDetail';
  actionCompleted?: Maybe<Scalars['Boolean']['output']>;
  activityFeedText?: Maybe<Scalars['String']['output']>;
  alreadyCompletedActionText?: Maybe<Scalars['String']['output']>;
  bounds?: Maybe<Scalars['JSON']['output']>;
  callToAction?: Maybe<Scalars['String']['output']>;
  completedActionText?: Maybe<Scalars['String']['output']>;
  completionImage?: Maybe<Scalars['JSON']['output']>;
  completionRichText?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  createdBy?: Maybe<Scalars['String']['output']>;
  dataTags?: Maybe<Array<Scalars['String']['output']>>;
  description?: Maybe<Scalars['String']['output']>;
  discoveryDescription?: Maybe<Scalars['String']['output']>;
  discoveryHeader?: Maybe<Scalars['String']['output']>;
  enableNotifications?: Maybe<Scalars['Boolean']['output']>;
  enableNotificationsText?: Maybe<Scalars['String']['output']>;
  endDate?: Maybe<Scalars['DateTime']['output']>;
  groupId?: Maybe<Scalars['String']['output']>;
  id: Scalars['String']['output'];
  isApproved?: Maybe<Scalars['Boolean']['output']>;
  isPrivate?: Maybe<Scalars['Boolean']['output']>;
  isPublished?: Maybe<Scalars['Boolean']['output']>;
  isRecurring?: Maybe<Scalars['Boolean']['output']>;
  limitedToLocation?: Maybe<Scalars['Boolean']['output']>;
  localeString?: Maybe<ActionLanguageVariation>;
  location?: Maybe<Scalars['JSON']['output']>;
  locationRadius?: Maybe<Scalars['String']['output']>;
  minimumGroupMembers?: Maybe<Scalars['Float']['output']>;
  minimumGroupUnitAmount?: Maybe<Scalars['String']['output']>;
  minimumGroupUnitId?: Maybe<Scalars['String']['output']>;
  minimumGroupUnitType?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  notificationObjectTemplate?: Maybe<Scalars['String']['output']>;
  notificationText?: Maybe<Scalars['String']['output']>;
  objectTypeId?: Maybe<Scalars['String']['output']>;
  onBoardingCompleted?: Maybe<Scalars['Boolean']['output']>;
  oncePerObject?: Maybe<Scalars['Boolean']['output']>;
  ownerId?: Maybe<Scalars['String']['output']>;
  photo?: Maybe<Scalars['JSON']['output']>;
  recurringInterval?: Maybe<IntervalType>;
  reputationAmount?: Maybe<Scalars['String']['output']>;
  rewardAmount?: Maybe<Scalars['Float']['output']>;
  rewardAmountText?: Maybe<Scalars['String']['output']>;
  rewardId?: Maybe<Scalars['String']['output']>;
  search?: Maybe<Scalars['String']['output']>;
  selfVerifiable?: Maybe<Scalars['Boolean']['output']>;
  shareImage?: Maybe<Scalars['JSON']['output']>;
  slug?: Maybe<Scalars['String']['output']>;
  startDate?: Maybe<Scalars['DateTime']['output']>;
  tags?: Maybe<Array<Scalars['String']['output']>>;
  timeRequired?: Maybe<Scalars['String']['output']>;
  title?: Maybe<Scalars['String']['output']>;
  titleObjectTemplate?: Maybe<Scalars['String']['output']>;
  trackId?: Maybe<Scalars['String']['output']>;
  trackOrder?: Maybe<Scalars['Float']['output']>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
  updatedBy?: Maybe<Scalars['String']['output']>;
  url?: Maybe<Scalars['String']['output']>;
  userActions?: Maybe<Array<UserAction>>;
  verificationRewardAmount?: Maybe<Scalars['String']['output']>;
  verifyRewardId?: Maybe<Scalars['String']['output']>;
};

export type ActionLanguageVariation = {
  __typename?: 'ActionLanguageVariation';
  actionId?: Maybe<Scalars['String']['output']>;
  activityFeedText?: Maybe<Scalars['String']['output']>;
  alreadyCompletedActionText?: Maybe<Scalars['String']['output']>;
  callToAction?: Maybe<Scalars['String']['output']>;
  completedActionText?: Maybe<Scalars['String']['output']>;
  completionRichText?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  createdBy?: Maybe<Scalars['String']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  discoveryDescription?: Maybe<Scalars['String']['output']>;
  discoveryHeader?: Maybe<Scalars['String']['output']>;
  enableNotificationsText?: Maybe<Scalars['String']['output']>;
  id: Scalars['String']['output'];
  langCode?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  notificationObjectTemplate?: Maybe<Scalars['String']['output']>;
  notificationText?: Maybe<Scalars['String']['output']>;
  ownerId?: Maybe<Scalars['String']['output']>;
  rewardAmountText?: Maybe<Scalars['String']['output']>;
  title?: Maybe<Scalars['String']['output']>;
  titleObjectTemplate?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
  updatedBy?: Maybe<Scalars['String']['output']>;
};

export type ActionTrackSearch = {
  __typename?: 'ActionTrackSearch';
  dataTags?: Maybe<Array<Scalars['String']['output']>>;
  description?: Maybe<Scalars['String']['output']>;
  discoveryDescription?: Maybe<Scalars['String']['output']>;
  id: Scalars['String']['output'];
  localeString?: Maybe<ActionTrackSearchLocaleString>;
  photo?: Maybe<Scalars['JSON']['output']>;
  search?: Maybe<Scalars['String']['output']>;
  type: Scalars['String']['output'];
};

export type ActionTrackSearchLocaleString = {
  __typename?: 'ActionTrackSearchLocaleString';
  description?: Maybe<Scalars['String']['output']>;
  discoveryDescription?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  title?: Maybe<Scalars['String']['output']>;
};

export type ApiToken = {
  __typename?: 'ApiToken';
  accessToken?: Maybe<Scalars['String']['output']>;
  accessTokenExpiresAt: Scalars['DateTime']['output'];
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  id: Scalars['String']['output'];
  ip?: Maybe<Scalars['String']['output']>;
  isVerified: Scalars['Boolean']['output'];
  lastPasswordVerified?: Maybe<Scalars['DateTime']['output']>;
  lastTotpVerified?: Maybe<Scalars['DateTime']['output']>;
  origin?: Maybe<Scalars['String']['output']>;
  otToken?: Maybe<Scalars['String']['output']>;
  totpEnabled: Scalars['Boolean']['output'];
  uagent?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
  userId: Scalars['String']['output'];
};

export enum ClimateInterest {
  Biodiversity = 'BIODIVERSITY',
  Climate_101 = 'CLIMATE_101',
  Compost = 'COMPOST',
  Disaster = 'DISASTER',
  Energy = 'ENERGY',
  Garden = 'GARDEN',
  Habits = 'HABITS',
  Rebates = 'REBATES',
  Surprise = 'SURPRISE',
  Trees = 'TREES',
  Water = 'WATER'
}

export type Impact = {
  __typename?: 'Impact';
  climateInterest?: Maybe<ClimateInterest>;
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  createdBy?: Maybe<Scalars['String']['output']>;
  dataTags?: Maybe<Array<Scalars['String']['output']>>;
  description?: Maybe<Scalars['String']['output']>;
  feedOrder?: Maybe<Scalars['Float']['output']>;
  header?: Maybe<Scalars['String']['output']>;
  headerImage?: Maybe<Scalars['JSON']['output']>;
  icon?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['String']['output'];
  image?: Maybe<Scalars['JSON']['output']>;
  impactObjectTypeId?: Maybe<Scalars['String']['output']>;
  impactType?: Maybe<Scalars['String']['output']>;
  impactUnitId?: Maybe<Scalars['String']['output']>;
  impactUnitValue?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  netGain?: Maybe<Scalars['Boolean']['output']>;
  objectTypeId?: Maybe<Scalars['String']['output']>;
  ownerId?: Maybe<Scalars['String']['output']>;
  perInterval?: Maybe<Scalars['String']['output']>;
  perUnitId?: Maybe<Scalars['String']['output']>;
  perValue?: Maybe<Scalars['String']['output']>;
  pureImage?: Maybe<Scalars['JSON']['output']>;
  richDescription?: Maybe<Scalars['String']['output']>;
  shareText?: Maybe<Scalars['String']['output']>;
  subHeader?: Maybe<Scalars['String']['output']>;
  type?: Maybe<Scalars['String']['output']>;
  unitId?: Maybe<Scalars['String']['output']>;
  unitValue?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
  updatedBy?: Maybe<Scalars['String']['output']>;
};

export type IntervalType = {
  __typename?: 'IntervalType';
  days?: Maybe<Scalars['Int']['output']>;
  hours?: Maybe<Scalars['Int']['output']>;
  minutes?: Maybe<Scalars['Int']['output']>;
  months?: Maybe<Scalars['Int']['output']>;
  seconds?: Maybe<Scalars['Int']['output']>;
  years?: Maybe<Scalars['Int']['output']>;
};

export type Mutation = {
  __typename?: 'Mutation';
  createUpdateUserDetails: User;
  createUser: User;
  createUserAddress: UserAddress;
  createUserReward?: Maybe<UserReward>;
  createUserSetting: UserSetting;
  fetchStreak: StreakInfo;
  forgotPassword: Scalars['String']['output'];
  incrementStreak: StreakInfo;
  removeUser: User;
  removeUserSetting: UserSetting;
  removerUserAddressById: UserAddress;
  signon: SignonResponse;
  updateUser: User;
  updateUserAddress: UserAddress;
  updateUserSetting: UserSetting;
  upsertUserActionAndActionItem: UserActionDetail;
};


export type MutationCreateUpdateUserDetailsArgs = {
  userAddressInput?: InputMaybe<UserAddressInput>;
  userInput?: InputMaybe<UserInput>;
  userSettingInput?: InputMaybe<UserSettingInput>;
};


export type MutationCreateUserArgs = {
  userInput: UserInput;
};


export type MutationCreateUserAddressArgs = {
  userAddressInput: UserAddressInput;
};


export type MutationCreateUserRewardArgs = {
  userRewardInput: UserRewardInput;
};


export type MutationCreateUserSettingArgs = {
  userSettingInput: UserSettingInput;
};


export type MutationForgotPasswordArgs = {
  email: Scalars['String']['input'];
};


export type MutationRemoveUserArgs = {
  id: Scalars['String']['input'];
};


export type MutationRemoveUserSettingArgs = {
  id: Scalars['String']['input'];
};


export type MutationRemoverUserAddressByIdArgs = {
  id: Scalars['String']['input'];
};


export type MutationSignonArgs = {
  signonInput: SignonInput;
};


export type MutationUpdateUserArgs = {
  userInput: UserInput;
};


export type MutationUpdateUserAddressArgs = {
  userAddressInput: UserAddressInput;
};


export type MutationUpdateUserSettingArgs = {
  userSettingInput: UserSettingInput;
};


export type MutationUpsertUserActionAndActionItemArgs = {
  isCompostMVP?: Scalars['Boolean']['input'];
  userActionInput?: InputMaybe<UserActionInput>;
  userActionItemInput?: InputMaybe<UserActionItemInput>;
};

export type NeighbourhoodImpact = {
  __typename?: 'NeighbourhoodImpact';
  impactedValue?: Maybe<Scalars['Float']['output']>;
  neighbourhood?: Maybe<Scalars['String']['output']>;
  totalUsers?: Maybe<Scalars['Float']['output']>;
};

export type ProgressLevelImage = {
  __typename?: 'ProgressLevelImage';
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  id: Scalars['String']['output'];
  image?: Maybe<Scalars['JSON']['output']>;
  progressLevelId: Scalars['String']['output'];
  progresssPercnetageFrom: Scalars['Float']['output'];
  progresssPercnetageTo: Scalars['Float']['output'];
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
};

export type ProgressLevelLanguageVariation = {
  __typename?: 'ProgressLevelLanguageVariation';
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  description: Scalars['String']['output'];
  displayName: Scalars['String']['output'];
  header: Scalars['String']['output'];
  id: Scalars['String']['output'];
  langCode: Scalars['String']['output'];
  progressLevelId: Scalars['String']['output'];
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
};

export type Query = {
  __typename?: 'Query';
  actions: Array<Action>;
  getActionDetails: Array<ActionDetail>;
  getActionTrackForSearch: Array<ActionTrackSearch>;
  getCurrentActionWeek: Array<UserActionWeek>;
  getSocialProof: SocialProof;
  getTopNeighbourhood: Array<NeighbourhoodImpact>;
  getTotalActionWeeks: Scalars['Float']['output'];
  getTrackActionsbyLocation: Array<Action>;
  getTracksbyLocation: Array<Track>;
  getUserActionCount: Scalars['Float']['output'];
  getUserActionWeekImpact: Array<UserActionWeek>;
  getUserCurrentProgress: UserCurrentProgress;
  getUserProgressDetail: UserProgressLevel;
  getUserProgressLevelUpDetail: Array<UserProgressLevelUpDetail>;
  tracks: Array<Track>;
  user: User;
  userAddress: UserAddress;
  userAddresses: Array<UserAddress>;
  userSetting: UserSetting;
  userSettings: Array<UserSetting>;
  users: Array<User>;
};


export type QueryGetTopNeighbourhoodArgs = {
  noofRecords?: Scalars['Float']['input'];
};


export type QueryGetTotalActionWeeksArgs = {
  neighbourhood: Scalars['String']['input'];
};


export type QueryUserArgs = {
  id: Scalars['String']['input'];
};


export type QueryUserAddressArgs = {
  id: Scalars['String']['input'];
};


export type QueryUserSettingArgs = {
  id: Scalars['String']['input'];
};

export type SignonInput = {
  email?: InputMaybe<Scalars['String']['input']>;
  isRegisterWithPassword?: InputMaybe<Scalars['Boolean']['input']>;
  password?: InputMaybe<Scalars['String']['input']>;
  rememberMe?: InputMaybe<Scalars['Boolean']['input']>;
  socialId?: InputMaybe<Scalars['String']['input']>;
  socialType?: InputMaybe<SocialType>;
};

export type SignonResponse = {
  __typename?: 'SignonResponse';
  apiToken?: Maybe<ApiToken>;
  isNewUser: Scalars['Boolean']['output'];
};

export type SocialProof = {
  __typename?: 'SocialProof';
  detail?: Maybe<Scalars['String']['output']>;
  profilePicture?: Maybe<Scalars['JSON']['output']>;
  userName?: Maybe<Scalars['String']['output']>;
};

export enum SocialType {
  Apple = 'Apple',
  Facebook = 'Facebook',
  Google = 'Google'
}

export type StreakInfo = {
  __typename?: 'StreakInfo';
  streak?: Maybe<Scalars['Float']['output']>;
  streakUpdatedAt?: Maybe<Scalars['String']['output']>;
};

export type Track = {
  __typename?: 'Track';
  LocaleString?: Maybe<TrackLanguageVariation>;
  bounds?: Maybe<Scalars['JSON']['output']>;
  color?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  createdBy?: Maybe<Scalars['String']['output']>;
  dataTags?: Maybe<Array<Scalars['String']['output']>>;
  description?: Maybe<Scalars['String']['output']>;
  discoveryDescription?: Maybe<Scalars['String']['output']>;
  feedOrder?: Maybe<Scalars['Float']['output']>;
  hideFromSearch?: Maybe<Scalars['Boolean']['output']>;
  icon?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['String']['output'];
  isApproved?: Maybe<Scalars['Boolean']['output']>;
  isBounds?: Maybe<Scalars['Boolean']['output']>;
  isPrivate?: Maybe<Scalars['Boolean']['output']>;
  isPublished?: Maybe<Scalars['Boolean']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  objectTypeId?: Maybe<Scalars['String']['output']>;
  ownerId?: Maybe<Scalars['String']['output']>;
  photo?: Maybe<Scalars['JSON']['output']>;
  richDescription?: Maybe<Scalars['String']['output']>;
  slug?: Maybe<Scalars['String']['output']>;
  tags?: Maybe<Array<Scalars['String']['output']>>;
  typeId?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
  updatedBy?: Maybe<Scalars['String']['output']>;
};

export type TrackLanguageVariation = {
  __typename?: 'TrackLanguageVariation';
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  createdBy?: Maybe<Scalars['String']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  discoveryDescription?: Maybe<Scalars['String']['output']>;
  id: Scalars['String']['output'];
  langCode?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  ownerId?: Maybe<Scalars['String']['output']>;
  richDescription?: Maybe<Scalars['String']['output']>;
  trackId?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
  updatedBy?: Maybe<Scalars['String']['output']>;
};

export type User = {
  __typename?: 'User';
  addresses?: Maybe<Array<UserAddress>>;
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  dataTags?: Maybe<Array<Scalars['String']['output']>>;
  displayName?: Maybe<Scalars['String']['output']>;
  id: Scalars['String']['output'];
  isAnonymousUser?: Maybe<Scalars['Boolean']['output']>;
  profilePicture?: Maybe<Scalars['JSON']['output']>;
  searchTsv?: Maybe<Scalars['String']['output']>;
  type?: Maybe<Scalars['Float']['output']>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
  userSetting?: Maybe<UserSetting>;
  username?: Maybe<Scalars['String']['output']>;
};

export type UserAction = {
  __typename?: 'UserAction';
  action?: Maybe<Action>;
  actionCompleteDate?: Maybe<Scalars['String']['output']>;
  actionId?: Maybe<Scalars['String']['output']>;
  actionStarted?: Maybe<Scalars['DateTime']['output']>;
  complete?: Maybe<Scalars['Boolean']['output']>;
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  createdBy?: Maybe<Scalars['String']['output']>;
  data?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['String']['output'];
  itemsUpdated?: Maybe<Scalars['DateTime']['output']>;
  location?: Maybe<Scalars['JSON']['output']>;
  objectId?: Maybe<Scalars['String']['output']>;
  ownerId?: Maybe<Scalars['String']['output']>;
  rejected?: Maybe<Scalars['Boolean']['output']>;
  track?: Maybe<Track>;
  trackId?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
  updatedBy?: Maybe<Scalars['String']['output']>;
  userActionItems?: Maybe<Array<UserActionItem>>;
  userId?: Maybe<Scalars['String']['output']>;
  userRating?: Maybe<Scalars['Float']['output']>;
  userStatusId?: Maybe<Scalars['String']['output']>;
  userUpdatedAt?: Maybe<Scalars['DateTime']['output']>;
  verified?: Maybe<Scalars['Boolean']['output']>;
  verifiedDate?: Maybe<Scalars['DateTime']['output']>;
  verifierStatusId?: Maybe<Scalars['String']['output']>;
  verifierUpdatedAt?: Maybe<Scalars['DateTime']['output']>;
};

export type UserActionDetail = {
  __typename?: 'UserActionDetail';
  action?: Maybe<Action>;
  actionCompleteDate?: Maybe<Scalars['String']['output']>;
  actionId?: Maybe<Scalars['String']['output']>;
  actionStarted?: Maybe<Scalars['DateTime']['output']>;
  complete?: Maybe<Scalars['Boolean']['output']>;
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  createdBy?: Maybe<Scalars['String']['output']>;
  data?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['String']['output'];
  itemsUpdated?: Maybe<Scalars['DateTime']['output']>;
  location?: Maybe<Scalars['JSON']['output']>;
  objectId?: Maybe<Scalars['String']['output']>;
  ownerId?: Maybe<Scalars['String']['output']>;
  progressImage?: Maybe<Scalars['JSON']['output']>;
  rejected?: Maybe<Scalars['Boolean']['output']>;
  track?: Maybe<Track>;
  trackId?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
  updatedBy?: Maybe<Scalars['String']['output']>;
  userActionItems?: Maybe<Array<UserActionItem>>;
  userId?: Maybe<Scalars['String']['output']>;
  userRating?: Maybe<Scalars['Float']['output']>;
  userStatusId?: Maybe<Scalars['String']['output']>;
  userUpdatedAt?: Maybe<Scalars['DateTime']['output']>;
  verified?: Maybe<Scalars['Boolean']['output']>;
  verifiedDate?: Maybe<Scalars['DateTime']['output']>;
  verifierStatusId?: Maybe<Scalars['String']['output']>;
  verifierUpdatedAt?: Maybe<Scalars['DateTime']['output']>;
};

export type UserActionItem = {
  __typename?: 'UserActionItem';
  actionId?: Maybe<Scalars['String']['output']>;
  actionItemId?: Maybe<Scalars['String']['output']>;
  bbox?: Maybe<Scalars['JSON']['output']>;
  boolean?: Maybe<Scalars['Boolean']['output']>;
  checkbox?: Maybe<Scalars['Boolean']['output']>;
  complete?: Maybe<Scalars['Boolean']['output']>;
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  createdBy?: Maybe<Scalars['String']['output']>;
  data?: Maybe<Scalars['JSON']['output']>;
  datetime?: Maybe<Scalars['DateTime']['output']>;
  id: Scalars['String']['output'];
  image?: Maybe<Scalars['JSON']['output']>;
  location?: Maybe<Scalars['JSON']['output']>;
  media?: Maybe<Scalars['JSON']['output']>;
  numeric?: Maybe<Scalars['String']['output']>;
  objectId?: Maybe<Scalars['String']['output']>;
  ownerId?: Maybe<Scalars['String']['output']>;
  rejected?: Maybe<Scalars['Boolean']['output']>;
  text?: Maybe<Scalars['String']['output']>;
  unitId?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
  updatedBy?: Maybe<Scalars['String']['output']>;
  userActionId?: Maybe<Scalars['String']['output']>;
  userId?: Maybe<Scalars['String']['output']>;
  userStatusId?: Maybe<Scalars['String']['output']>;
  userUpdatedAt?: Maybe<Scalars['DateTime']['output']>;
  verified?: Maybe<Scalars['Boolean']['output']>;
  verifiedDate?: Maybe<Scalars['DateTime']['output']>;
  verifierStatusId?: Maybe<Scalars['String']['output']>;
  verifierUpdatedAt?: Maybe<Scalars['DateTime']['output']>;
};

export type UserActionWeek = {
  __typename?: 'UserActionWeek';
  actionId?: Maybe<Scalars['String']['output']>;
  actionWeeks?: Maybe<Scalars['Float']['output']>;
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  createdBy?: Maybe<Scalars['String']['output']>;
  id: Scalars['String']['output'];
  impacts?: Maybe<Array<Impact>>;
  lastActionCompletionWeek?: Maybe<Scalars['String']['output']>;
  neighbourhood?: Maybe<Scalars['String']['output']>;
  ownerId?: Maybe<Scalars['String']['output']>;
  state?: Maybe<Scalars['String']['output']>;
  trackId?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
  updatedBy?: Maybe<Scalars['String']['output']>;
  user?: Maybe<User>;
  userId?: Maybe<Scalars['String']['output']>;
};

export enum UserActivityType {
  ActionCompleted = 'ACTION_COMPLETED',
  Admin = 'ADMIN',
  Onboarded = 'ONBOARDED',
  Referral = 'REFERRAL'
}

export type UserAddress = {
  __typename?: 'UserAddress';
  addressLine1?: Maybe<Scalars['String']['output']>;
  addressLine2?: Maybe<Scalars['String']['output']>;
  addressLine3?: Maybe<Scalars['String']['output']>;
  city?: Maybe<Scalars['String']['output']>;
  countyProvince?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  createdBy?: Maybe<Scalars['String']['output']>;
  id: Scalars['String']['output'];
  other?: Maybe<Scalars['String']['output']>;
  ownerId: Scalars['String']['output'];
  postcode?: Maybe<Scalars['String']['output']>;
  state?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
  updatedBy?: Maybe<Scalars['String']['output']>;
};

export type UserAddressInput = {
  addressLine1?: InputMaybe<Scalars['String']['input']>;
  addressLine2?: InputMaybe<Scalars['String']['input']>;
  addressLine3?: InputMaybe<Scalars['String']['input']>;
  city?: InputMaybe<Scalars['String']['input']>;
  countyProvince?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['String']['input']>;
  other?: InputMaybe<Scalars['String']['input']>;
  ownerId?: InputMaybe<Scalars['String']['input']>;
  postcode?: InputMaybe<Scalars['String']['input']>;
  state?: InputMaybe<Scalars['String']['input']>;
};

export type UserCurrentProgress = {
  __typename?: 'UserCurrentProgress';
  progressImage?: Maybe<Scalars['JSON']['output']>;
  sproutCount?: Maybe<Scalars['Float']['output']>;
};

export type UserInput = {
  dataTags?: InputMaybe<Array<Scalars['String']['input']>>;
  displayName?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['String']['input']>;
  isAnonymousUser?: InputMaybe<Scalars['Boolean']['input']>;
  profilePicture?: InputMaybe<Scalars['JSON']['input']>;
  searchTsv?: InputMaybe<Scalars['String']['input']>;
  type?: InputMaybe<Scalars['Float']['input']>;
  username?: InputMaybe<Scalars['String']['input']>;
};

export type UserProgressLevel = {
  __typename?: 'UserProgressLevel';
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  createdBy: Scalars['String']['output'];
  dataTags?: Maybe<Array<Scalars['String']['output']>>;
  description: Scalars['String']['output'];
  displayName: Scalars['String']['output'];
  header: Scalars['String']['output'];
  id: Scalars['String']['output'];
  image?: Maybe<Scalars['JSON']['output']>;
  levelRangeFrom: Scalars['Float']['output'];
  levelRangeTo: Scalars['Float']['output'];
  name: Scalars['String']['output'];
  progressImage?: Maybe<Scalars['JSON']['output']>;
  progressLevelImages?: Maybe<Array<ProgressLevelImage>>;
  progressLevelLanguageVariations?: Maybe<Array<ProgressLevelLanguageVariation>>;
  progressPercentage?: Maybe<Scalars['Float']['output']>;
  socialProof?: Maybe<SocialProof>;
  sproutCount?: Maybe<Scalars['Float']['output']>;
  streakCount?: Maybe<Scalars['Float']['output']>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
  updatedBy: Scalars['String']['output'];
};

export type UserProgressLevelUpDetail = {
  __typename?: 'UserProgressLevelUpDetail';
  count?: Maybe<Scalars['Float']['output']>;
  progressDetail?: Maybe<Scalars['String']['output']>;
};

export type UserReward = {
  __typename?: 'UserReward';
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  createdBy?: Maybe<Scalars['String']['output']>;
  dateAcquired?: Maybe<Scalars['DateTime']['output']>;
  id: Scalars['String']['output'];
  progressLevelId?: Maybe<Scalars['String']['output']>;
  referenceId?: Maybe<Scalars['String']['output']>;
  rewardActivityType: UserActivityType;
  rewardPoints?: Maybe<Scalars['Float']['output']>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
  updatedBy?: Maybe<Scalars['String']['output']>;
  userId: Scalars['String']['output'];
};

export type UserRewardInput = {
  dateAcquired?: InputMaybe<Scalars['DateTime']['input']>;
  id?: InputMaybe<Scalars['String']['input']>;
  progressLevelId?: InputMaybe<Scalars['String']['input']>;
  referenceId?: InputMaybe<Scalars['String']['input']>;
  rewardActivityType: UserActivityType;
  rewardPoints?: InputMaybe<Scalars['Float']['input']>;
  userId: Scalars['String']['input'];
};

export type UserSetting = {
  __typename?: 'UserSetting';
  bounds?: Maybe<Scalars['String']['output']>;
  closeBounds?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  createdBy?: Maybe<Scalars['String']['output']>;
  extendedBounds?: Maybe<Scalars['String']['output']>;
  firstName?: Maybe<Scalars['String']['output']>;
  id: Scalars['String']['output'];
  langCode?: Maybe<Scalars['String']['output']>;
  lastName?: Maybe<Scalars['String']['output']>;
  location?: Maybe<Scalars['JSON']['output']>;
  neighbourhood?: Maybe<Scalars['String']['output']>;
  searchRadius?: Maybe<Scalars['Float']['output']>;
  state?: Maybe<Scalars['String']['output']>;
  temporaryBounds?: Maybe<Scalars['String']['output']>;
  timezone?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
  updatedBy?: Maybe<Scalars['String']['output']>;
  userId: Scalars['String']['output'];
  zip?: Maybe<Scalars['Int']['output']>;
};

export type UserSettingInput = {
  bounds?: InputMaybe<Scalars['String']['input']>;
  closeBounds?: InputMaybe<Scalars['String']['input']>;
  extendedBounds?: InputMaybe<Scalars['String']['input']>;
  firstName?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['String']['input']>;
  langCode?: InputMaybe<Scalars['String']['input']>;
  lastName?: InputMaybe<Scalars['String']['input']>;
  location?: InputMaybe<Scalars['JSON']['input']>;
  neighbourhood?: InputMaybe<Scalars['String']['input']>;
  searchRadius?: InputMaybe<Scalars['Float']['input']>;
  state?: InputMaybe<Scalars['String']['input']>;
  temporaryBounds?: InputMaybe<Scalars['String']['input']>;
  timezone?: InputMaybe<Scalars['String']['input']>;
  userId?: InputMaybe<Scalars['String']['input']>;
  zip?: InputMaybe<Scalars['Int']['input']>;
};

export type UserActionInput = {
  actionCompleteDate?: InputMaybe<Scalars['String']['input']>;
  actionId?: InputMaybe<Scalars['String']['input']>;
  actionStarted?: InputMaybe<Scalars['DateTime']['input']>;
  complete?: InputMaybe<Scalars['Boolean']['input']>;
  createdBy?: InputMaybe<Scalars['String']['input']>;
  data?: InputMaybe<Scalars['JSON']['input']>;
  id?: InputMaybe<Scalars['String']['input']>;
  itemsUpdated?: InputMaybe<Scalars['DateTime']['input']>;
  location?: InputMaybe<Scalars['JSON']['input']>;
  objectId?: InputMaybe<Scalars['String']['input']>;
  ownerId?: InputMaybe<Scalars['String']['input']>;
  rejected?: InputMaybe<Scalars['Boolean']['input']>;
  trackId?: InputMaybe<Scalars['String']['input']>;
  updatedBy?: InputMaybe<Scalars['String']['input']>;
  userId?: InputMaybe<Scalars['String']['input']>;
  userRating?: InputMaybe<Scalars['Float']['input']>;
  userStatusId?: InputMaybe<Scalars['String']['input']>;
  userUpdatedAt?: InputMaybe<Scalars['DateTime']['input']>;
  verified?: InputMaybe<Scalars['Boolean']['input']>;
  verifiedDate?: InputMaybe<Scalars['DateTime']['input']>;
  verifierStatusId?: InputMaybe<Scalars['String']['input']>;
  verifierUpdatedAt?: InputMaybe<Scalars['DateTime']['input']>;
};

export type UserActionItemInput = {
  actionId?: InputMaybe<Scalars['String']['input']>;
  actionItemId?: InputMaybe<Scalars['String']['input']>;
  bbox?: InputMaybe<Scalars['JSON']['input']>;
  boolean?: InputMaybe<Scalars['Boolean']['input']>;
  checkbox?: InputMaybe<Scalars['Boolean']['input']>;
  complete?: InputMaybe<Scalars['Boolean']['input']>;
  createdBy?: InputMaybe<Scalars['String']['input']>;
  data?: InputMaybe<Scalars['JSON']['input']>;
  datetime?: InputMaybe<Scalars['DateTime']['input']>;
  id?: InputMaybe<Scalars['String']['input']>;
  image?: InputMaybe<Scalars['JSON']['input']>;
  imageUpload?: InputMaybe<Scalars['Upload']['input']>;
  location?: InputMaybe<Scalars['JSON']['input']>;
  media?: InputMaybe<Scalars['JSON']['input']>;
  numeric?: InputMaybe<Scalars['String']['input']>;
  objectId?: InputMaybe<Scalars['String']['input']>;
  ownerId?: InputMaybe<Scalars['String']['input']>;
  rejected?: InputMaybe<Scalars['Boolean']['input']>;
  text?: InputMaybe<Scalars['String']['input']>;
  unitId?: InputMaybe<Scalars['String']['input']>;
  updatedBy?: InputMaybe<Scalars['String']['input']>;
  userActionId?: InputMaybe<Scalars['String']['input']>;
  userId?: InputMaybe<Scalars['String']['input']>;
  userStatusId?: InputMaybe<Scalars['String']['input']>;
  userUpdatedAt?: InputMaybe<Scalars['DateTime']['input']>;
  verified?: InputMaybe<Scalars['Boolean']['input']>;
  verifiedDate?: InputMaybe<Scalars['DateTime']['input']>;
  verifierStatusId?: InputMaybe<Scalars['String']['input']>;
  verifierUpdatedAt?: InputMaybe<Scalars['DateTime']['input']>;
};

export type CompleteUserActionItemMutationVariables = Exact<{
  userActionItemId?: InputMaybe<Scalars['String']['input']>;
  complete?: InputMaybe<Scalars['Boolean']['input']>;
  file?: InputMaybe<Scalars['Upload']['input']>;
}>;


export type CompleteUserActionItemMutation = { __typename?: 'Mutation', upsertUserActionAndActionItem: { __typename?: 'UserActionDetail', id: string, actionId?: string | null, userId?: string | null, trackId?: string | null, ownerId?: string | null, complete?: boolean | null, rejected?: boolean | null, verified?: boolean | null, createdBy?: string | null, createdAt?: any | null, userActionItems?: Array<{ __typename?: 'UserActionItem', id: string, actionItemId?: string | null, userActionId?: string | null, image?: any | null, data?: any | null, location?: any | null, complete?: boolean | null }> | null } };

export type CreateUserActionCompostMutationVariables = Exact<{
  trackId?: InputMaybe<Scalars['String']['input']>;
  userId?: InputMaybe<Scalars['String']['input']>;
  actionId?: InputMaybe<Scalars['String']['input']>;
}>;


export type CreateUserActionCompostMutation = { __typename?: 'Mutation', upsertUserActionAndActionItem: { __typename?: 'UserActionDetail', id: string, userId?: string | null, trackId?: string | null, actionId?: string | null, complete?: boolean | null, actionCompleteDate?: string | null, userActionItems?: Array<{ __typename?: 'UserActionItem', id: string, userActionId?: string | null, actionItemId?: string | null, complete?: boolean | null }> | null } };

export type CreateUserActionMutationVariables = Exact<{
  trackId?: InputMaybe<Scalars['String']['input']>;
  userId?: InputMaybe<Scalars['String']['input']>;
  actionId?: InputMaybe<Scalars['String']['input']>;
  complete?: InputMaybe<Scalars['Boolean']['input']>;
  actionCompleteDate?: InputMaybe<Scalars['String']['input']>;
}>;


export type CreateUserActionMutation = { __typename?: 'Mutation', upsertUserActionAndActionItem: { __typename?: 'UserActionDetail', id: string, userId?: string | null, trackId?: string | null, actionId?: string | null, complete?: boolean | null, actionCompleteDate?: string | null, progressImage?: any | null, userActionItems?: Array<{ __typename?: 'UserActionItem', id: string, userActionId?: string | null, actionItemId?: string | null, complete?: boolean | null }> | null } };

export type UpdateUserActionCompostMutationVariables = Exact<{
  userActionId?: InputMaybe<Scalars['String']['input']>;
  actionCompleteDate?: InputMaybe<Scalars['String']['input']>;
  complete?: InputMaybe<Scalars['Boolean']['input']>;
}>;


export type UpdateUserActionCompostMutation = { __typename?: 'Mutation', upsertUserActionAndActionItem: { __typename?: 'UserActionDetail', id: string, userId?: string | null, trackId?: string | null, actionId?: string | null, complete?: boolean | null, actionCompleteDate?: string | null, userActionItems?: Array<{ __typename?: 'UserActionItem', id: string, userActionId?: string | null, actionItemId?: string | null, complete?: boolean | null }> | null } };

export type CompleteUserActionCompostMutationVariables = Exact<{
  userActionId?: InputMaybe<Scalars['String']['input']>;
  actionCompleteDate?: InputMaybe<Scalars['String']['input']>;
  complete?: InputMaybe<Scalars['Boolean']['input']>;
}>;


export type CompleteUserActionCompostMutation = { __typename?: 'Mutation', upsertUserActionAndActionItem: { __typename?: 'UserActionDetail', id: string, userId?: string | null, trackId?: string | null, actionId?: string | null, complete?: boolean | null, actionCompleteDate?: string | null, userActionItems?: Array<{ __typename?: 'UserActionItem', id: string, userActionId?: string | null, actionItemId?: string | null, complete?: boolean | null }> | null } };

export type IncrementStreakMutationVariables = Exact<{ [key: string]: never; }>;


export type IncrementStreakMutation = { __typename?: 'Mutation', incrementStreak: { __typename?: 'StreakInfo', streak?: number | null, streakUpdatedAt?: string | null } };

export type FetchStreakMutationVariables = Exact<{ [key: string]: never; }>;


export type FetchStreakMutation = { __typename?: 'Mutation', fetchStreak: { __typename?: 'StreakInfo', streak?: number | null, streakUpdatedAt?: string | null } };

export type GetCurrentActionWeekQueryVariables = Exact<{ [key: string]: never; }>;


export type GetCurrentActionWeekQuery = { __typename?: 'Query', getCurrentActionWeek: Array<{ __typename?: 'UserActionWeek', id: string, userId?: string | null, actionId?: string | null, trackId?: string | null, actionWeeks?: number | null, lastActionCompletionWeek?: string | null, neighbourhood?: string | null, state?: string | null, createdAt?: any | null, updatedAt?: any | null, createdBy?: string | null, updatedBy?: string | null, ownerId?: string | null, user?: { __typename?: 'User', displayName?: string | null, profilePicture?: any | null } | null }> };

export type ActionDetailsQueryVariables = Exact<{ [key: string]: never; }>;


export type ActionDetailsQuery = { __typename?: 'Query', getActionDetails: Array<{ __typename?: 'ActionDetail', id: string, name?: string | null, title?: string | null, dataTags?: Array<string> | null, isRecurring?: boolean | null, trackId?: string | null, trackOrder?: number | null, rewardAmount?: number | null, onBoardingCompleted?: boolean | null, actionCompleted?: boolean | null, callToAction?: string | null, completedActionText?: string | null, userActions?: Array<{ __typename?: 'UserAction', id: string, complete?: boolean | null, actionCompleteDate?: string | null, userActionItems?: Array<{ __typename?: 'UserActionItem', id: string }> | null }> | null, localeString?: { __typename?: 'ActionLanguageVariation', name?: string | null, title?: string | null, rewardAmountText?: string | null } | null }> };

export type ForgotPasswordMutationMutationVariables = Exact<{
  email: Scalars['String']['input'];
}>;


export type ForgotPasswordMutationMutation = { __typename?: 'Mutation', forgotPassword: string };

export type CreateNewBackendUserMutationVariables = Exact<{
  displayName: Scalars['String']['input'];
  userId: Scalars['String']['input'];
  userSettingId: Scalars['String']['input'];
  lastName: Scalars['String']['input'];
  firstName: Scalars['String']['input'];
  zip: Scalars['Int']['input'];
}>;


export type CreateNewBackendUserMutation = { __typename?: 'Mutation', createUpdateUserDetails: { __typename?: 'User', id: string, username?: string | null, displayName?: string | null, profilePicture?: any | null, searchTsv?: string | null, type?: number | null, createdAt?: any | null, updatedAt?: any | null, dataTags?: Array<string> | null, isAnonymousUser?: boolean | null, userSetting?: { __typename?: 'UserSetting', zip?: number | null } | null } };

export type GetUserProgressDetailQueryVariables = Exact<{ [key: string]: never; }>;


export type GetUserProgressDetailQuery = { __typename?: 'Query', getUserProgressDetail: { __typename?: 'UserProgressLevel', description: string, displayName: string, sproutCount?: number | null, progressImage?: any | null, progressPercentage?: number | null, streakCount?: number | null, socialProof?: { __typename?: 'SocialProof', detail?: string | null, profilePicture?: any | null, userName?: string | null } | null } };

export type GetUserProgressImageQueryVariables = Exact<{ [key: string]: never; }>;


export type GetUserProgressImageQuery = { __typename?: 'Query', getUserProgressDetail: { __typename?: 'UserProgressLevel', progressImage?: any | null } };

export type GetUserActionCountQueryVariables = Exact<{ [key: string]: never; }>;


export type GetUserActionCountQuery = { __typename?: 'Query', getUserActionCount: number };

export type GetTotalActionWeeksQueryVariables = Exact<{
  neighbourhood: Scalars['String']['input'];
}>;


export type GetTotalActionWeeksQuery = { __typename?: 'Query', getTotalActionWeeks: number };

export type GetUserActionWeekImpactQueryVariables = Exact<{ [key: string]: never; }>;


export type GetUserActionWeekImpactQuery = { __typename?: 'Query', getUserActionWeekImpact: Array<{ __typename?: 'UserActionWeek', id: string, userId?: string | null, actionWeeks?: number | null, lastActionCompletionWeek?: string | null, impacts?: Array<{ __typename?: 'Impact', id: string, name?: string | null, dataTags?: Array<string> | null, image?: any | null, richDescription?: string | null, pureImage?: any | null }> | null }> };


export const CompleteUserActionItemDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CompleteUserActionItem"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"userActionItemId"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"complete"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Boolean"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"file"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Upload"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"upsertUserActionAndActionItem"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"userActionItemInput"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"userActionItemId"}}},{"kind":"ObjectField","name":{"kind":"Name","value":"complete"},"value":{"kind":"Variable","name":{"kind":"Name","value":"complete"}}},{"kind":"ObjectField","name":{"kind":"Name","value":"imageUpload"},"value":{"kind":"Variable","name":{"kind":"Name","value":"file"}}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"actionId"}},{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"trackId"}},{"kind":"Field","name":{"kind":"Name","value":"ownerId"}},{"kind":"Field","name":{"kind":"Name","value":"complete"}},{"kind":"Field","name":{"kind":"Name","value":"rejected"}},{"kind":"Field","name":{"kind":"Name","value":"verified"}},{"kind":"Field","name":{"kind":"Name","value":"createdBy"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"userActionItems"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"actionItemId"}},{"kind":"Field","name":{"kind":"Name","value":"userActionId"}},{"kind":"Field","name":{"kind":"Name","value":"image"}},{"kind":"Field","name":{"kind":"Name","value":"data"}},{"kind":"Field","name":{"kind":"Name","value":"location"}},{"kind":"Field","name":{"kind":"Name","value":"complete"}}]}}]}}]}}]} as unknown as DocumentNode<CompleteUserActionItemMutation, CompleteUserActionItemMutationVariables>;
export const CreateUserActionCompostDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateUserActionCompost"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"trackId"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"userId"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"actionId"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"upsertUserActionAndActionItem"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"userActionInput"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"trackId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"trackId"}}},{"kind":"ObjectField","name":{"kind":"Name","value":"userId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"userId"}}},{"kind":"ObjectField","name":{"kind":"Name","value":"actionId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"actionId"}}},{"kind":"ObjectField","name":{"kind":"Name","value":"complete"},"value":{"kind":"BooleanValue","value":false}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"trackId"}},{"kind":"Field","name":{"kind":"Name","value":"actionId"}},{"kind":"Field","name":{"kind":"Name","value":"complete"}},{"kind":"Field","name":{"kind":"Name","value":"actionCompleteDate"}},{"kind":"Field","name":{"kind":"Name","value":"userActionItems"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"userActionId"}},{"kind":"Field","name":{"kind":"Name","value":"actionItemId"}},{"kind":"Field","name":{"kind":"Name","value":"complete"}}]}}]}}]}}]} as unknown as DocumentNode<CreateUserActionCompostMutation, CreateUserActionCompostMutationVariables>;
export const CreateUserActionDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateUserAction"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"trackId"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"userId"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"actionId"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"complete"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Boolean"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"actionCompleteDate"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"upsertUserActionAndActionItem"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"userActionInput"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"trackId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"trackId"}}},{"kind":"ObjectField","name":{"kind":"Name","value":"userId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"userId"}}},{"kind":"ObjectField","name":{"kind":"Name","value":"actionId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"actionId"}}},{"kind":"ObjectField","name":{"kind":"Name","value":"complete"},"value":{"kind":"Variable","name":{"kind":"Name","value":"complete"}}},{"kind":"ObjectField","name":{"kind":"Name","value":"actionCompleteDate"},"value":{"kind":"Variable","name":{"kind":"Name","value":"actionCompleteDate"}}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"trackId"}},{"kind":"Field","name":{"kind":"Name","value":"actionId"}},{"kind":"Field","name":{"kind":"Name","value":"complete"}},{"kind":"Field","name":{"kind":"Name","value":"actionCompleteDate"}},{"kind":"Field","name":{"kind":"Name","value":"progressImage"}},{"kind":"Field","name":{"kind":"Name","value":"userActionItems"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"userActionId"}},{"kind":"Field","name":{"kind":"Name","value":"actionItemId"}},{"kind":"Field","name":{"kind":"Name","value":"complete"}}]}}]}}]}}]} as unknown as DocumentNode<CreateUserActionMutation, CreateUserActionMutationVariables>;
export const UpdateUserActionCompostDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateUserActionCompost"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"userActionId"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"actionCompleteDate"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"complete"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Boolean"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"upsertUserActionAndActionItem"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"userActionInput"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"userActionId"}}},{"kind":"ObjectField","name":{"kind":"Name","value":"actionCompleteDate"},"value":{"kind":"Variable","name":{"kind":"Name","value":"actionCompleteDate"}}},{"kind":"ObjectField","name":{"kind":"Name","value":"complete"},"value":{"kind":"Variable","name":{"kind":"Name","value":"complete"}}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"trackId"}},{"kind":"Field","name":{"kind":"Name","value":"actionId"}},{"kind":"Field","name":{"kind":"Name","value":"complete"}},{"kind":"Field","name":{"kind":"Name","value":"actionCompleteDate"}},{"kind":"Field","name":{"kind":"Name","value":"userActionItems"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"userActionId"}},{"kind":"Field","name":{"kind":"Name","value":"actionItemId"}},{"kind":"Field","name":{"kind":"Name","value":"complete"}}]}}]}}]}}]} as unknown as DocumentNode<UpdateUserActionCompostMutation, UpdateUserActionCompostMutationVariables>;
export const CompleteUserActionCompostDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CompleteUserActionCompost"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"userActionId"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"actionCompleteDate"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"complete"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Boolean"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"upsertUserActionAndActionItem"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"userActionInput"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"userActionId"}}},{"kind":"ObjectField","name":{"kind":"Name","value":"actionCompleteDate"},"value":{"kind":"Variable","name":{"kind":"Name","value":"actionCompleteDate"}}},{"kind":"ObjectField","name":{"kind":"Name","value":"complete"},"value":{"kind":"Variable","name":{"kind":"Name","value":"complete"}}}]}},{"kind":"Argument","name":{"kind":"Name","value":"isCompostMVP"},"value":{"kind":"BooleanValue","value":true}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"trackId"}},{"kind":"Field","name":{"kind":"Name","value":"actionId"}},{"kind":"Field","name":{"kind":"Name","value":"complete"}},{"kind":"Field","name":{"kind":"Name","value":"actionCompleteDate"}},{"kind":"Field","name":{"kind":"Name","value":"userActionItems"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"userActionId"}},{"kind":"Field","name":{"kind":"Name","value":"actionItemId"}},{"kind":"Field","name":{"kind":"Name","value":"complete"}}]}}]}}]}}]} as unknown as DocumentNode<CompleteUserActionCompostMutation, CompleteUserActionCompostMutationVariables>;
export const IncrementStreakDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"incrementStreak"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"incrementStreak"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"streak"}},{"kind":"Field","name":{"kind":"Name","value":"streakUpdatedAt"}}]}}]}}]} as unknown as DocumentNode<IncrementStreakMutation, IncrementStreakMutationVariables>;
export const FetchStreakDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"fetchStreak"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"fetchStreak"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"streak"}},{"kind":"Field","name":{"kind":"Name","value":"streakUpdatedAt"}}]}}]}}]} as unknown as DocumentNode<FetchStreakMutation, FetchStreakMutationVariables>;
export const GetCurrentActionWeekDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"getCurrentActionWeek"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getCurrentActionWeek"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"actionId"}},{"kind":"Field","name":{"kind":"Name","value":"trackId"}},{"kind":"Field","name":{"kind":"Name","value":"actionWeeks"}},{"kind":"Field","name":{"kind":"Name","value":"lastActionCompletionWeek"}},{"kind":"Field","name":{"kind":"Name","value":"neighbourhood"}},{"kind":"Field","name":{"kind":"Name","value":"state"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"createdBy"}},{"kind":"Field","name":{"kind":"Name","value":"updatedBy"}},{"kind":"Field","name":{"kind":"Name","value":"ownerId"}},{"kind":"Field","name":{"kind":"Name","value":"user"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"displayName"}},{"kind":"Field","name":{"kind":"Name","value":"profilePicture"}}]}}]}}]}}]} as unknown as DocumentNode<GetCurrentActionWeekQuery, GetCurrentActionWeekQueryVariables>;
export const ActionDetailsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"ActionDetails"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getActionDetails"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"dataTags"}},{"kind":"Field","name":{"kind":"Name","value":"isRecurring"}},{"kind":"Field","name":{"kind":"Name","value":"trackId"}},{"kind":"Field","name":{"kind":"Name","value":"trackOrder"}},{"kind":"Field","name":{"kind":"Name","value":"rewardAmount"}},{"kind":"Field","name":{"kind":"Name","value":"onBoardingCompleted"}},{"kind":"Field","name":{"kind":"Name","value":"actionCompleted"}},{"kind":"Field","name":{"kind":"Name","value":"callToAction"}},{"kind":"Field","name":{"kind":"Name","value":"completedActionText"}},{"kind":"Field","name":{"kind":"Name","value":"userActions"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"complete"}},{"kind":"Field","name":{"kind":"Name","value":"actionCompleteDate"}},{"kind":"Field","name":{"kind":"Name","value":"userActionItems"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"localeString"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"rewardAmountText"}}]}}]}}]}}]} as unknown as DocumentNode<ActionDetailsQuery, ActionDetailsQueryVariables>;
export const ForgotPasswordMutationDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"forgotPasswordMutation"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"email"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"forgotPassword"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"email"},"value":{"kind":"Variable","name":{"kind":"Name","value":"email"}}}]}]}}]} as unknown as DocumentNode<ForgotPasswordMutationMutation, ForgotPasswordMutationMutationVariables>;
export const CreateNewBackendUserDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateNewBackendUser"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"displayName"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"userId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"userSettingId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"lastName"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"firstName"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"zip"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createUpdateUserDetails"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"userInput"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"userId"}}},{"kind":"ObjectField","name":{"kind":"Name","value":"displayName"},"value":{"kind":"Variable","name":{"kind":"Name","value":"displayName"}}}]}},{"kind":"Argument","name":{"kind":"Name","value":"userSettingInput"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"userSettingId"}}},{"kind":"ObjectField","name":{"kind":"Name","value":"userId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"userId"}}},{"kind":"ObjectField","name":{"kind":"Name","value":"firstName"},"value":{"kind":"Variable","name":{"kind":"Name","value":"firstName"}}},{"kind":"ObjectField","name":{"kind":"Name","value":"lastName"},"value":{"kind":"Variable","name":{"kind":"Name","value":"lastName"}}},{"kind":"ObjectField","name":{"kind":"Name","value":"zip"},"value":{"kind":"Variable","name":{"kind":"Name","value":"zip"}}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"username"}},{"kind":"Field","name":{"kind":"Name","value":"displayName"}},{"kind":"Field","name":{"kind":"Name","value":"profilePicture"}},{"kind":"Field","name":{"kind":"Name","value":"searchTsv"}},{"kind":"Field","name":{"kind":"Name","value":"type"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"dataTags"}},{"kind":"Field","name":{"kind":"Name","value":"isAnonymousUser"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}},{"kind":"Field","name":{"kind":"Name","value":"userSetting"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"zip"}}]}}]}}]}}]} as unknown as DocumentNode<CreateNewBackendUserMutation, CreateNewBackendUserMutationVariables>;
export const GetUserProgressDetailDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetUserProgressDetail"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getUserProgressDetail"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"displayName"}},{"kind":"Field","name":{"kind":"Name","value":"sproutCount"}},{"kind":"Field","name":{"kind":"Name","value":"socialProof"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"detail"}},{"kind":"Field","name":{"kind":"Name","value":"profilePicture"}},{"kind":"Field","name":{"kind":"Name","value":"userName"}}]}},{"kind":"Field","name":{"kind":"Name","value":"progressImage"}},{"kind":"Field","name":{"kind":"Name","value":"progressPercentage"}},{"kind":"Field","name":{"kind":"Name","value":"streakCount"}}]}}]}}]} as unknown as DocumentNode<GetUserProgressDetailQuery, GetUserProgressDetailQueryVariables>;
export const GetUserProgressImageDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetUserProgressImage"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getUserProgressDetail"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"progressImage"}}]}}]}}]} as unknown as DocumentNode<GetUserProgressImageQuery, GetUserProgressImageQueryVariables>;
export const GetUserActionCountDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetUserActionCount"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getUserActionCount"}}]}}]} as unknown as DocumentNode<GetUserActionCountQuery, GetUserActionCountQueryVariables>;
export const GetTotalActionWeeksDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"getTotalActionWeeks"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"neighbourhood"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getTotalActionWeeks"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"neighbourhood"},"value":{"kind":"Variable","name":{"kind":"Name","value":"neighbourhood"}}}]}]}}]} as unknown as DocumentNode<GetTotalActionWeeksQuery, GetTotalActionWeeksQueryVariables>;
export const GetUserActionWeekImpactDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"getUserActionWeekImpact"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getUserActionWeekImpact"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"actionWeeks"}},{"kind":"Field","name":{"kind":"Name","value":"lastActionCompletionWeek"}},{"kind":"Field","name":{"kind":"Name","value":"impacts"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"dataTags"}},{"kind":"Field","name":{"kind":"Name","value":"image"}},{"kind":"Field","name":{"kind":"Name","value":"richDescription"}},{"kind":"Field","name":{"kind":"Name","value":"pureImage"}}]}}]}}]}}]} as unknown as DocumentNode<GetUserActionWeekImpactQuery, GetUserActionWeekImpactQueryVariables>;