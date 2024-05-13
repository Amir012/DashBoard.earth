import { gql } from "@apollo/client";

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
  }
`;

export const GET_EMAIL = gql`
  query getCurrentUserEmail {
    getCurrentUser {
      userSetting {
        user {
          emailsByOwnerId {
            nodes {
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
  query GetCurrentUserDisplayName {
    getCurrentUser {
      id
      userSetting {
        id
        firstName
        lastName
        neighbourhood
        user {
          userCharacteristic {
            climateInterest
          }
          userLocations {
            nodes {
              id
            }
          }
          userCharacteristic {
            userId
            id
          }
        }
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
        neighbourhood
        location {
          x
          y
        }
        firstName
        lastName
        zip
      }
    }
  }
`;

export const COMPLETED_USER_ACTION = gql`
  query CompletedActionsForMyDashboard(
    $userId: UUID!
    $first: Int!
    $trackId: UUIDFilter
  ) {
    user(id: $userId) {
      id
      userActions(
        orderBy: UPDATED_AT_DESC
        first: $first
        condition: { complete: true }
        filter: { not: { trackId: $trackId } }
      ) {
        totalCount
        nodes {
          track {
            id
          }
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
            nodes {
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
      id
      userSavedActions(
        first: $first
        offset: $offset
        orderBy: UPDATED_AT_DESC
      ) {
        totalCount
        nodes {
          id
          trackId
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

export const GET_USER_ADDRESS = gql`
  query getUserAddress($userId: UUID!) {
    user(id: $userId) {
      userSetting {
        zip
      }
      addressesByOwnerId {
        nodes {
          addressLine3
          countyProvince
          state
          addressLine1
          postcode
          id
          other
        }
      }
    }
  }
`;
export const GET_USER_LOCATION = gql`
  query GetCurrentUserLocation {
    getCurrentUser {
      userSetting {
        id
        user {
          userLocations {
            nodes {
              id
            }
          }
        }
      }
    }
  }
`;
