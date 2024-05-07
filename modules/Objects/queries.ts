import { gql } from "@apollo/client";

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

export const TRACK_OBJECT_DATA = gql`
  query getObjectTrackData($objectId: UUID!) {
    object(id: $objectId) {
      track {
        name
      }
    }
  }
`;

export const OBJECT_CREATION_ACTION_ITEMS = gql`
  query objectCreationActionsAndActionItems($actionId: UUID!) {
    action(id: $actionId) {
      id
      title
      name
      localeStrings {
        title
      }
      objectType {
        id
        name
        localeStrings {
          name
        }
        attrs: objectTypeAttributes(
          orderBy: ATTR_ORDER_ASC
          filter: { attrOrder: { greaterThan: 0 } }
        ) {
          nodes {
            localeStrings {
              label
            }
            label
            id
            name
            attrOrder
            values: objectTypeValuesByAttrId(orderBy: NAME_ASC) {
              nodes {
                localeStrings {
                  name
                }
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
    objects(
      condition: {
        ownerId: $userId
        typeId: "3b71372f-777a-5d81-ac75-7ab1616c30d5"
      }
    ) {
      totalCount
      nodes {
        name
        id
        description
        photo
        userActions(
          condition: { complete: true }
          orderBy: UPDATED_AT_DESC
          first: 1
        ) {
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

export const USER_INPUT_OBJECT_IMPACTS = gql`
  query userInputObjectImpacts($userId: UUID!) {
    objects(condition: { ownerId: $userId }) {
      nodes {
        name
        id
        userActions(condition: { verified: true }) {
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
    userTracks(condition: { userId: $userId, isPartner: false }) {
      totalCount
      nodes {
        id
        trackId
      }
    }
    user(id: $userId) {
      userActions(
        orderBy: CREATED_AT_DESC
        first: $first
        condition: { complete: true }
      ) {
        totalCount
        nodes {
          id
        }
      }
      userSavedActions(
        first: $first
        offset: $offset
        orderBy: UPDATED_AT_DESC
      ) {
        totalCount
        nodes {
          id
        }
      }
      userCharacteristic {
        id
        userId
      }
    }
  }
`;

export const GET_ALL_USER_IMPACTS = gql`
  query GetAllUserImpacts($userId: UUID!) {
    userTracks(
      condition: { userId: $userId }
      filter: { joinedAt: { isNull: false } }
    ) {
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
                localeStrings {
                  title
                }
                userActions(
                  condition: { verified: true, complete: true, userId: $userId }
                ) {
                  totalCount
                }
                actionImpacts {
                  nodes {
                    impact {
                      impactType
                      type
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

export const GET_USER_ACTION_COUNT = gql`
  query {
    getUserActionCount
  }
`;

export const GET_IMPACT_BY_TAG = gql`
  query getImpactsByTag($tags: [String!]) {
    impacts(filter: { dataTags: { overlaps: $tags } }) {
      nodes {
        id
        name
        image
        icon
        dataTags
        richDescription
        description
        impactUnitValue
        pureImage
      }
    }
  }
`;

export const GET_TOTAL_ACTION_WEEKS = gql`
  query getTotalActionWeeks($neighbourhood: String!) {
    getTotalActionWeeks(neighbourhood: $neighbourhood)
  }
`;

export const GET_USER_ACTION_WEEK_IMPACT = gql`
  query getUserActionWeekImpact {
    getUserActionWeekImpact {
      id
      userId
      actionWeeks
      lastActionCompletionWeek
      impacts {
        id
        name
        dataTags
        image
        richDescription
        pureImage
      }
    }
  }
`;
