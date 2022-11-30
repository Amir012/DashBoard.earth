import { gql } from '@apollo/client';

export const IS_LOGGED_IN = gql`
  query IsUserLoggedIn {
    isLoggedIn @client
  }
`;

export const USER_ID = gql`
  query UserId {
    getCurrentUserId
  }
`;

export const VERSION_CHECK = gql`
  query checkAppVersion {
    appConstants {
      nodes {
        name
        value
      }
    }
    getCurrentUser {
      userSetting {
        user{
          emailsByOwnerId{
            nodes{
              email
            }
          }
        }
      }
    }
  }
`;

export const TAGS = gql`
  query actionTags {
    actions(filter: { tags: { contains: "trees" } }) {
      nodes {
        id
        title
        tags
      }
    }
  }
`;

export const USER_EMAIL = gql`
  query UserEmail($userId: UUID!) {
    user(id: $userId) {
      emailsByOwnerId {
        nodes {
          email
          isVerified
        }
      }
    }
  }
`;

export const CURRENT_USER_DISPLAY_NAME = gql`
  query getGetCurrentUserDisplayName{
    getCurrentUser {
      id
      userSetting {
        id
        firstName
        lastName
      }
    }
  }
`;

export const CURRENT_USER_DATA = gql`
  query getGetCurrentUserQuery {
    getCurrentUser {
      id
      displayName
      profilePicture
      emailsByOwnerId {
        nodes {
          email
        }
      }
      phoneNumbersByOwnerId {
        nodes {
          number
        }
      }
      userActions {
        totalCount
      }
      userSetting {
        id
        location {
          x
          y
        }
        firstName
        lastName
        zip
      }
      userSavedActions {
        totalCount
      }
    }
  }
`;

// move this to trees later
export const CURRENT_USER_DATA_AND_TREES = gql`
  query getGetCurrentUserAndTreesQuery($userId: UUID!) {
    user(id: $userId) {
      displayName
      profilePicture
      userActions(condition: { complete: true }) {
        totalCount
      }
      userSetting {
        zip
      }
      userSavedActions {
        totalCount
      }
    }
    objects(
      condition: {
        typeId: "3b71372f-777a-5d81-ac75-7ab1616c30d5"
        ownerId: $userId
      }
    ) {
      totalCount
      nodes {
        name
      }
    }
  }
`;

export const COMPLETED_USER_ACTION = gql`
  query CompletedActionsForMyDashboard($userId: UUID!, $first: Int!) {
    user(id: $userId) {
      id
      userActions(
        orderBy: UPDATED_AT_DESC
        first: $first
        condition: { complete: true }
      ) {
        totalCount
        nodes {
          id
          verifiedDate
          createdAt
          updatedAt
          objectId
          action {
            id
            localeStrings {
              activityFeedText
              title
              discoveryDescription
              callToAction
            }
            activityFeedText
            title
            callToAction
          }
          userActionReactions {
            totalCount
            nodes{
              id
            }
          }
        }
      }
    }
  }
`;

export const SAVED_USER_ACTION = gql`
query SavedActionsForMyDashboard(
  $userId: UUID!
  $first: Int!
  $offset: Int!
) {
  user(id: $userId) {
    __typename
    id
    userSavedActions(
      first: $first
      offset: $offset
      orderBy: UPDATED_AT_DESC
    ) {
      totalCount
      nodes {
        id
        updatedAt
        action {
          id
          trackActions {
            nodes {
              id
              track {
                id
                name
              }
            }
          }
          localeStrings {
            title
            callToAction
            discoveryDescription
          }
          slug
          photo
          title
          timeRequired {
            minutes
            hours
          }
          callToAction
        }
      }
    }
  }
}
`;

export const GET_ZIP_CODES = gql`
  query getZipCodes {
    zipCodes {
      nodes {
        zip
      }
    }
  }
`;
