import { Duration, Nodes, File } from "modules/types";

export interface Actions {
  actions: Nodes<Action>;
}

export interface Action {
  // id: string;
  title: string;
  discoveryDescription: string;
  discoveryHeader: string;
  // timeRequired: Duration;
  photo: File;
  // callToAction: string;
  // activityFeedText: string;
  // location: Coordinates;
}

export interface UserAction {
  id: string;
  verifiedDate: string | undefined;
  location: Coordinates;
  action: Action;
  user: User;
  userActionReactions: UserActionReaction;
  myReactions: UserActionReaction;
}

export interface UserActionReaction {
  totalCount: number;
}

export interface Coordinates {
  x: number;
  y: number;
}

export interface User {
  id: string;
  displayName: string;
  profilePicture: string;
  userSetting?: {
    zip: string;
    location: Coordinates;
  };
}

export interface Goals {
  goals: Nodes<Goal>;
}

export interface Goal {
  id: string;
  name: string;
  slug: string;
  shortName: string;
  subHead: string;
}

export interface GoalDetailsResponse {
  goal: GoalDetails;
  userFilterActions: UserFilterActionsResponse;
}

export interface UserFilterActionsResponse {
  userSavedActions: Nodes<{ actionId: string }>;
  userPassActions: Nodes<{ actionId: string }>;
  userActions: Nodes<{ actionId: string }>;
}

export interface GoalExplanation {
  id: string;
  audio: File;
  audioDuration: Duration;
  explanationTitle: string;
  explanation: string;
}

export interface GoalDetails {
  goalExplanations: Nodes<GoalExplanation>;

  actions: Nodes<Action>;
}

export interface ActionDetailsResponse {
  action: ActionDetails;
}

interface ActionDetails {
  title: string;
  timeRequired: Duration;
  completedActionText: string;
  alreadyCompletedActionText: string;
  description: string;
  photo: File;
  userActions: {
    nodes: {
      user: {
        displayName: string;
        profilePicture: File;
        userSetting: {
          zip: number;
        };
      };
    }[];
    totalCount: number;
  };
  owner: {
    displayName: string;
    profilePicture: File;
    organizationProfileByOrganizationId: {
      name: string;
      website: string;
    };
  };
  approved: boolean;
  actionItems: Nodes<ActionItem>;
}

export interface ActionItem {
  link: string;
  id: string;
  type: string;
  url: string;
  itemOrder: number;
  timeRequired: Duration;
  isRequired: boolean;
  embedCode: string;
  description: string;
}

export type Image = {
  url: string;
};

export type UserImpact = {
  id: string;
  name: string;
  dataTags: string[];
  image: Image;
  richDescription: string;
  pureImage: Image;
};

export type UserActionWeekImpact = {
  id: string;
  userId: string;
  actionWeeks: string[];
  lastActionCompletionWeek: string;
  impacts: UserImpact[];
};
