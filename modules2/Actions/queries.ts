import { gql } from "@apollo/client";

export const GET_COMPOST_ACTION_COMPLETEION_COUNT = gql`
  query getCurrentActionWeek {
    getCurrentActionWeek {
      id
      userId
      actionId
      trackId
      actionWeeks
      lastActionCompletionWeek
      neighbourhood
      state
      createdAt
      updatedAt
      createdBy
      updatedBy
      ownerId
      user {
        displayName
        profilePicture
      }
    }
  }
`;

export const All_Track_Action = gql`
  query ActionDetails {
    getActionDetails {
      id
      name
      title
      dataTags
      isRecurring
      trackId
      trackOrder
      rewardAmount
      onBoardingCompleted
      actionCompleted
      callToAction
      completedActionText
      userActions {
        id
        complete
        actionCompleteDate
        userActionItems {
          id
        }
      }
      localeString {
        name
        title
        rewardAmountText
      }
    }
  }
`;
