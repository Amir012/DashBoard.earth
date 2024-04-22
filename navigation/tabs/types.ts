import { UserAction } from "modules/Actions";

export type BottomTabParamList = {
  community: undefined;
  actions: undefined;
  dashboard: undefined;
  Partners: undefined;
};

export type ActionsTabParamList = {
  ProgramDiscoveryList: { refresh?: boolean };
  ActionScreen: { id: string; goal: string; fromMap?: boolean };
};

export type DashboardTabParamList = {
  UserSettingScreen: undefined;
  Settings: undefined;
  EditProfile: undefined;
  RewardScreen: undefined;
  MyDashboard: undefined;
  YourActionScreen: undefined;
  YouSavedScreen: undefined;
  ResetPasswordScreen: undefined;
  userAvatarScreen: undefined;
  PathPreviewScreenTab: undefined;
  AccountDeletionScreen: undefined;
  DeleteQueryScreen: undefined;
  DefaultCongratsScreen: undefined;
  GreatJobOverlay: undefined;
  ActionScreenNew: { id: string; goal: string; fromMap?: boolean };
};

export type CommunityParamList = {
  Map: undefined;
  ActionScreen: { id: string; fromMap: boolean };
  ClapsList: { actionId: any };
};

export type CommunityTabParamList = {
  Community: undefined;
  MapModal: {
    userAction: UserAction;
    currentUserId: string;
  };
};
