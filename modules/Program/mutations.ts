import { gql } from "@apollo/client";

export const ADD_USER_TO_PROGRAM = gql`
  mutation addUserToProgram(
    $trackId: UUID!
    $userId: UUID!
    $joinedAt: Datetime
  ) {
    createUserTrack(
      input: {
        userTrack: { joinedAt: $joinedAt, userId: $userId, trackId: $trackId }
      }
    ) {
      userTrack {
        id
        track {
          id
          trackActions {
            nodes {
              dataTags
              action {
                id
              }
            }
          }
        }
      }
    }
  }
`;

export const ADD_GROUP_MEMBERSHIP = gql`
  mutation addGroupMembership($userId: UUID!, $groupId: UUID!) {
    createGroupMembership(
      input: { groupMembership: { actorId: $userId, entityId: $groupId } }
    ) {
      groupMembership {
        id
      }
    }
  }
`;

export const APPROVE_LOCALE_ACTION = gql`
  mutation ApproveLocaleAction($userActionId: UUID!) {
    createUserActionVerification(
      input: {
        userActionVerification: {
          userActionId: $userActionId
          verified: true
          rejected: false
        }
      }
    ) {
      userActionVerification {
        id
      }
    }
  }
`;

export const REJECT_LOCALE_ACTION = gql`
  mutation RejectLocaleAction($userActionId: UUID!) {
    createUserActionVerification(
      input: {
        userActionVerification: {
          userActionId: $userActionId
          verified: false
          rejected: true
        }
      }
    ) {
      userActionVerification {
        id
      }
    }
  }
`;
export const CREATE_USER_ACTION_ITEM_VERIFICATION = gql`
  mutation CreateUserActionItemVerification(
    $userActionItemId: UUID!
    $verified: Boolean
    $reject: Boolean
  ) {
    createUserActionItemVerification(
      input: {
        userActionItemVerification: {
          userActionItemId: $userActionItemId
          verified: $verified
          rejected: $reject
        }
      }
    ) {
      userActionItemVerification {
        id
      }
    }
  }
`;

export const REJECT_LOCALE_LEADER_ACTION = gql`
  mutation RejectLocaleLeaderAction(
    $userActionItemId: UUID!
    $verified: Boolean
    $notes: String
    $reject: Boolean
  ) {
    createUserActionItemVerification(
      input: {
        userActionItemVerification: {
          notes: $notes
          userActionItemId: $userActionItemId
          verified: $verified
          rejected: $reject
        }
      }
    ) {
      userActionItemVerification {
        id
        notes
      }
    }
  }
`;

export const CREATE_USER_ACTION_VERIFICATION = gql`
  mutation CreateUserActionVerification(
    $userActionId: UUID!
    $verified: Boolean
    $reject: Boolean
  ) {
    createUserActionVerification(
      input: {
        userActionVerification: {
          userActionId: $userActionId
          verified: $verified
          rejected: $reject
        }
      }
    ) {
      userActionVerification {
        id
      }
      userAction {
        id
      }
    }
  }
`;
