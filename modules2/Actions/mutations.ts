import { gql } from "@apollo/client";

export const COMPLETE_USER_ACTION = gql`
  mutation CompleteUserActionItem(
    $userActionItemId: String
    $complete: Boolean
    $file: Upload
  ) {
    upsertUserActionAndActionItem(
      userActionItemInput: {
        id: $userActionItemId
        complete: $complete
        imageUpload: $file
      }
    ) {
      id
      actionId
      userId
      trackId
      ownerId
      complete
      rejected
      verified
      createdBy
      createdAt
      userActionItems {
        id
        actionItemId
        userActionId
        image
        data
        location
        complete
      }
    }
  }
`;

export const CREATE_COMPOST_USER_ACTION = gql`
  mutation CreateUserActionCompost(
    $trackId: String
    $userId: String
    $actionId: String
  ) {
    upsertUserActionAndActionItem(
      userActionInput: {
        trackId: $trackId
        userId: $userId
        actionId: $actionId
        complete: false
      }
    ) {
      id
      userId
      trackId
      actionId
      complete
      actionCompleteDate
      userActionItems {
        id
        userActionId
        actionItemId
        complete
      }
    }
  }
`;

export const CREATE_USER_ACTION = gql`
  mutation CreateUserAction(
    $trackId: String
    $userId: String
    $actionId: String
    $complete: Boolean
    $actionCompleteDate: String
  ) {
    upsertUserActionAndActionItem(
      userActionInput: {
        trackId: $trackId
        userId: $userId
        actionId: $actionId
        complete: $complete
        actionCompleteDate: $actionCompleteDate
      }
    ) {
      id
      userId
      trackId
      actionId
      complete
      actionCompleteDate
      progressImage
      userActionItems {
        id
        userActionId
        actionItemId
        complete
      }
    }
  }
`;

export const UPDATE_COMPOST_USER_ACTION = gql`
  mutation UpdateUserActionCompost(
    $userActionId: String
    $actionCompleteDate: String
    $complete: Boolean
  ) {
    upsertUserActionAndActionItem(
      userActionInput: {
        id: $userActionId
        actionCompleteDate: $actionCompleteDate
        complete: $complete
      }
    ) {
      id
      userId
      trackId
      actionId
      complete
      actionCompleteDate
      userActionItems {
        id
        userActionId
        actionItemId
        complete
      }
    }
  }
`;
export const COMPLETE_COMPOST_USER_ACTION = gql`
  mutation CompleteUserActionCompost(
    $userActionId: String
    $actionCompleteDate: String
    $complete: Boolean
  ) {
    upsertUserActionAndActionItem(
      userActionInput: {
        id: $userActionId
        actionCompleteDate: $actionCompleteDate
        complete: $complete
      }
      isCompostMVP: true
    ) {
      id
      userId
      trackId
      actionId
      complete
      actionCompleteDate
      userActionItems {
        id
        userActionId
        actionItemId
        complete
      }
    }
  }
`;

export const INCREMENT_STREAK = gql`
  mutation incrementStreak {
    incrementStreak {
      streak
      streakUpdatedAt
    }
  }
`;

export const FETCH_STREAK = gql`
  mutation fetchStreak {
    fetchStreak {
      streak
      streakUpdatedAt
    }
  }
`;
