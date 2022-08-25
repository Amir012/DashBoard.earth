import { gql } from '@apollo/client';

export const SPECIES_LIST = gql`
  query SpeciesList {
    objectType(id: "3b71372f-777a-5d81-ac75-7ab1616c30d5") {
      attrs: objectTypeAttributes {
        nodes {
          id
          name
          values: objectTypeValuesByAttrId(orderBy: NAME_ASC) {
            nodes {
              name
              id
              photo
              description
            }
          }
        }
      }
    }
  }
`;

export const OBJECT_CREATION_ACTION_ITEMS = gql`
  query objectCreationActionsAndActionItems($actionId: UUID!) {
    action(id: $actionId) {
      id
      title
      objectType {
        id
        name
        attrs: objectTypeAttributes(
          orderBy: ATTR_ORDER_ASC
          filter: { attrOrder: { greaterThan: 0 } }
        ) {
          nodes {
            label
            id
            name
            attrOrder
            values: objectTypeValuesByAttrId(orderBy: NAME_ASC) {
              nodes {
                valueOrder
                name
                id
                photo
                description
              }
            }
          }
        }
      }
      actionItems {
        nodes {
          id
          name
          richDescription
          richCompletionConfirmation
          image
          localeStrings {
            name
            richCompletionConfirmation
            richDescription
            richDescription
            callToAction
            completedButtonText
          }
          itemType {
            name
            slug
          }
        }
      }
    }
  }
`;

export const OBJECT_LIST = gql`
  query getObjectUserActions($userId: UUID!) {
    userActions(condition: { userId: $userId, complete: true }) {
      nodes {
        action {
          localeStrings {
            title
            discoveryHeader
            discoveryDescription
            activityFeedText
            alreadyCompletedActionText
            callToAction
            description
            description
          }
          id
          title
          slug
          tags
          discoveryHeader
          discoveryDescription
          activityFeedText
          alreadyCompletedActionText
          callToAction
          photo
          description
        }
        complete
      }
    }
    user(id: $userId) {
      userActions(condition: { complete: true }) {
        totalCount
      }
    }
    actions(filter: { tags: { contains: "trees" } }) {
      nodes {
        localeStrings {
          title
          discoveryHeader
          discoveryDescription
          activityFeedText
          alreadyCompletedActionText
          callToAction
          description
        }
        owner {
          displayName
        }
        id
        title
        tags
        discoveryHeader
        discoveryDescription
        activityFeedText
        alreadyCompletedActionText
        callToAction
        photo
        description
      }
    }
    objects(condition: { ownerId: $userId, typeId: "3b71372f-777a-5d81-ac75-7ab1616c30d5" }) {
      totalCount
      nodes {
        name
        id
        description
        photo
        userActions(condition: { complete: true }, orderBy: UPDATED_AT_DESC, first: 1) {
          nodes {
            updatedAt
            complete
            action {
              title
              trackActions(first: 1) {
                nodes {
                  trackOrder
                }
              }
            }
            objectId
          }
        }
      }
    }
    tracks(condition: { slug: "tree-care-track" }) {
      nodes {
        trackActions(orderBy: TRACK_ORDER_ASC) {
          nodes {
            trackOrder
            id
            isRequired
            action {
              localeStrings {
                title
                description
                discoveryHeader
                discoveryDescription
                callToAction
                activityFeedText
              }
              id
              title
              description
              discoveryHeader
              discoveryDescription
              isRecurring
              startDate
              callToAction
              photo
              activityFeedText
              recurringInterval {
                seconds
                minutes
                hours
                days
                months
                years
              }
            }
          }
        }
      }
    }
  }
`;

export const ObjectCount = gql`
  query ObjectCount($userId: UUID!) {
    objects(condition: { typeId: "3b71372f-777a-5d81-ac75-7ab1616c30d5", ownerId: $userId }) {
      totalCount
      nodes {
        name
      }
    }
  }
`;

export const AllUsersImpact = gql`
  query AllUsersImpact {
    objects {
      totalCount
      nodes {
        type {
          localeStrings {
            name
          }
          impacts {
            nodes {
              id
              richDescription
              name
              unitValue
              impactUnitValue
              impactType
              impactUnit {
                name
              }
              perUnit {
                name
              }
            }
          }
        }
      }
    }
  }
`;

export const USER_INPUT_OBJECT_IMPACTS = gql`
  query userInputObjectImpacts($userId: UUID!) {
    objects(condition: { ownerId: $userId }) {
      nodes {
        name
        id
        userActions {
          totalCount
          nodes {
            userActionItems {
              nodes {
                numeric
              }
            }
          }
        }
      }
    }
  }
`;

export const GET_USER_ACTIONS_TOTAL_COUNT = gql`
  query getUserActionsTotalCount($userId: UUID!, $first: Int!, $offset: Int!) {
    userTracks(condition: { userId: $userId }) {
      totalCount
    }
    user(id: $userId) {
      userActions(orderBy: CREATED_AT_DESC, first: $first, condition: { complete: true }) {
        totalCount
      }
      userSavedActions(first: $first, offset: $offset, orderBy: UPDATED_AT_DESC) {
        totalCount
      }
    }
  }
`;

export const GET_ALL_USER_IMPACTS = gql`
  query GetAllUserImpacts($userId: UUID!) {
    userTracks(condition: { userId: $userId }) {
      totalCount
      nodes {
        trackId
        track {
          name
          trackActions {
            nodes {
              action {
                id
                title
                localeStrings{
                  title
                }
                userActions(condition: { userId: $userId }) {
                  totalCount
                }
                actionImpacts {
                  nodes {
                    impact {
                      icon
                      description
                      richDescription
                      impactUnitValue
                      dataTags
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
`;
