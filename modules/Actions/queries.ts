import { gql } from '@apollo/client';

export const GET_ACTIONS = gql`
  query GetActions($limit: Int, $offset: Int) {
    getCurrentUser {
      id
      profilePicture
      displayName
    }
    actions(
      first: $limit
      offset: $offset
      filter: { dataTags: { distinctFrom: "admin-preview" } }
    ) {
      totalCount
      pageInfo {
        endCursor
        startCursor
        hasNextPage
      }
      nodes {
        userActions(condition: { verified: true }) {
          nodes {
            user {
              displayName
              profilePicture
              userSetting {
                zip
              }
            }
          }
          totalCount
        }
        localeStrings {
          discoveryDescription
          discoveryHeader
          title
          callToAction
        }
        url
        discoveryDescription
        discoveryHeader
        endDate
        id
        photo
        title
        timeRequired {
          minutes
          hours
        }
        callToAction
        trackActions {
          nodes {
            id
            track {
              name
            }
            trackOrder
          }
        }
        url
      }
    }
    userFilterActions: getCurrentUser {
      userSavedActions {
        nodes {
          actionId
        }
      }
      userPassActions {
        nodes {
          actionId
        }
      }
      userActions(condition: { complete: true }) {
        totalCount
        nodes {
          user {
            username
          }
          actionId
        }
      }
    }
  }
`;

export const CALENDAR_TASK = gql`
  query getCalendarActionItem($actionId: UUID!) {
    actions(condition: { id: $actionId }) {
      nodes {
        id
        title
        actionItems {
          nodes {
            itemType {
              slug
              name
            }
            richDescription
            description
            endDate
            startDate
          }
        }
      }
    }
  }
`;

export const IMPACT_DETAILS = gql`
  query getImpactDetail($actionId: UUID!) {
    action(id: $actionId) {
      impactsByActionImpactActionIdAndImpactId {
        nodes {
          localeStrings {
            richDescription
            description
          }
          dataTags
          id
          name
          impactType
          impactUnit {
            name
          }
          richDescription
          unitValue
          impactUnitValue
          description
        }
      }
    }
  }
`;

export const ALL_TRACKS_BY_ACTION = gql`
  query getAllTracksByActions($actionId: UUID!) {
    action(id: $actionId) {
      trackActions {
        nodes {
          track {
            name
          }
        }
      }
    }
  }
`;

export const ACTION_DETAILS = gql`
  query ActionDetail($actionId: UUID!, $userId: UUID!, $userActionId: UUID!) {
    action(id: $actionId) {
      objectTypeId
      objectType {
        name
      }
      url
      id
      tags
      shareImage
      localeStrings {
        title
        callToAction
        description
        completionRichText
        discoveryDescription
        activityFeedText
        completedActionText
      }
      title
      callToAction
      photo
      startDate
      endDate
      dataTags
      completionRichText
      discoveryDescription
      activityFeedText
      goals {
        nodes {
          actionGoals {
            nodes {
              goal {
                name
              }
            }
          }
        }
      }
      timeRequired {
        minutes
        hours
      }
      completedActionText
      alreadyCompletedActionText
      description
      userActions(first: 3, condition: { verified: true }) {
        nodes {
          id
          user {
            displayName
            profilePicture
            userSetting {
              zip
            }
          }
        }
        totalCount
      }
      myReactions: userActionReactions(condition: { reacterId: $userId }) {
        totalCount
        nodes {
          id
        }
      }
      owner {
        profilePicture
        organizationProfileByOrganizationId {
          localeStrings {
            name
          }
          name
          website
        }
      }
      actionItems(orderBy: ITEM_ORDER_ASC) {
        nodes {
          url
          id
          name
          media
          action {
            localeStrings {
              title
            }
          }
          badgeImage
          itemType {
            name
            slug
          }
          localeStrings {
            callToAction
            name
            notificationText
            richDescription
            description
            completedButtonText
            richCompletionConfirmation
          }
          startDate
          endDate
          description
          richDescription
          image
          completedButtonText
          richCompletionConfirmation
          callToAction
          isRequired
          embedCode
          itemOrder
          timeRequired {
            minutes
            hours
          }
        }
        totalCount
      }
    }
    userFilterActions: getCurrentUser {
      userSavedActions {
        nodes {
          id
          actionId
        }
      }
      userPassActions {
        nodes {
          id
          actionId
        }
      }
      userActions(condition: { complete: true }) {
        nodes {
          id
          actionId
        }
      }
    }
    userAction(id: $userActionId) {
      id
      userActionItems {
        nodes {
          id
          actionItem {
            itemOrder
          }
          actionItemId
          complete
          actionItem {
            localeStrings {
              callToAction
            }
            callToAction
            isRequired
            id
          }
        }
      }
    }
  }
`;

export const GET_ORGANIZATION = gql`
  query GetFeaturedOrgs {
    tracks(
      filter: {
        ownerId: { distinctFrom: "1e68800d-f85c-5d42-b439-8523700e1572" }
      }
    ) {
      nodes {
        name
        id
        isPrivate
        description
        photo
        icon
        localeStrings {
          name
          description
        }
        trackActions(orderBy: TRACK_ORDER_ASC) {
          nodes {
            trackOrder
            action {
              localeStrings {
                discoveryDescription
                discoveryHeader
                title
              }
              dataTags
              url
              discoveryDescription
              discoveryHeader
              endDate
              id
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
    users(
      condition: { type: 1 }
      filter: { dataTags: { contains: "org-card" } }
    ) {
      nodes {
        id
        displayName
        organizationProfileByOrganizationId {
          localeStrings {
            name
            description
          }
          id
          name
          description
          organizationId
          headerImage
          organization {
            profilePicture
          }
        }
        actionsByOwnerId {
          nodes {
            localeStrings {
              discoveryDescription
              discoveryHeader
              callToAction
              title
            }
            timeRequired {
              minutes
            }
            tags
            url
            discoveryDescription
            discoveryHeader
            endDate
            callToAction
            id
            photo
            title
          }
        }
      }
    }
  }
`;

export const GET_ORGANISATION_ACTIONS = gql`
  query GetFeaturOrgs($orgId: UUID!, $userId: UUID) {
    user(id: $orgId) {
      id
      displayName
      organizationProfileByOrganizationId {
        localeStrings {
          name
          description
        }
        name
        description
        organizationId
        headerImage
        organization {
          profilePicture
        }
      }
      actionsByOwnerId {
        nodes {
          localeStrings {
            title
            discoveryDescription
            callToAction
          }
          userActions(
            condition: { userId: $userId }
            orderBy: UPDATED_AT_DESC
            first: 1
          ) {
            totalCount
            nodes {
              action {
                title
              }
              complete
              actionStarted
              updatedAt
            }
          }
          tags
          url
          discoveryDescription
          discoveryHeader
          endDate
          callToAction
          id
          photo
          title
        }
      }
    }
  }
`;

export const ACTION_QUESTIONS = gql`
  query GetActionFormQuestions($ActionQuestions1: UUID!) {
    action(id: $ActionQuestions1) {
      id
      ownerId
      title
      ownerId
      forms {
        nodes {
          id
          name
          actionItemId
          questions: formQuestions(orderBy: QUESTION_ORDER_ASC) {
            nodes {
              pageNum
              pageTitle
              pageCta
              questionOrder
              question {
                localeStrings {
                  label
                  questionPrompt
                  richDescription
                }
                id
                description
                richDescription
                image
                label
                helpText
                isRequired
                placeholder
                isReusable
                isPrivate
                template {
                  name
                  questionPrompt
                  description
                  richDescription
                  image
                  label
                  helpText
                  placeholder
                  isReusable
                  isPrivate
                  questionType {
                    name
                    fieldType
                  }
                  values: questionValuesByTemplateId(orderBy: VALUE_ORDER_ASC) {
                    nodes {
                      localeStrings {
                        text
                        richDescription
                      }
                      name
                      description
                      richDescription
                      numeric
                      valueOrder
                      text
                      image
                      checkbox
                      data
                      isOther
                    }
                  }
                }
                questionPrompt
                questionType {
                  name
                  fieldType
                  slug
                }
                values: questionValuesByQuestionId(orderBy: VALUE_ORDER_ASC) {
                  nodes {
                    name
                    description
                    richDescription
                    numeric
                    valueOrder
                    text
                    image
                    checkbox
                    data
                    isOther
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

export const INCOMPLETE_USER_ACTIONS = gql`
  query CheckForIncompleteActions($actionId: UUID, $userId: UUID!) {
    userActions(
      condition: { actionId: $actionId, userId: $userId }
      filter: { complete: { equalTo: false } }
    ) {
      nodes {
        object {
          id
        }
        id
      }
    }
  }
`;
export const GET_COMPLETED_ACTION_TOTAL = gql`
  query GetCompleteUserAction($userId: UUID!) {
    userActions(
      condition: { userId: $userId }
      filter: { complete: { equalTo: true } }
    ) {
      totalCount
    }
  }
`;
export const userActions = gql`
  query userActionQuery($userActionId: UUID!) {
    userAction(id: $userActionId) {
      userActionItems {
        nodes {
          complete
          actionItem {
            id
          }
        }
      }
    }
  }
`;
export const GET_LANGUAGE_VARIABLES = gql`
  query dictionary($langCode: String) {
    languageDictionaries(condition: { langCode: $langCode }) {
      nodes {
        langCode
        name
        translated
      }
    }
  }
`;

export const USER_LOCATION_TYPE = gql`
  query getUserLocationTypes {
    userLocationTypes {
      nodes {
        name
        id
      }
    }
  }
`;

export const GET_OBJECT_TYPES = gql`
  query getObjectTypes {
    objectTypes {
      nodes {
        name
        id
      }
    }
  }
`;

export const GET_TRACK_TYPES = gql`
  query getTrackTypes {
    trackTypes {
      nodes {
        ref
        id
      }
    }
  }
`;

export const GET_TRACK_NAME = gql`
  query getTrackInfo($trackId: UUID!) {
    track(id: $trackId) {
      name
      dataTags
    }
    trackActions {
      nodes {
        action {
          title
          id
        }
      }
    }
  }
`;

export const GET_USER_TRACKS = gql`
  query getUserTrack($userId: UUID!) {
    userTracks(condition: { userId: $userId },filter:{joinedAt:{isNull:false}}) {
      nodes {
        trackId
      }
    }
  }
`;

export const GET_USER_NAME = gql`
query getUserName($userId:UUID!){
  user(id:$userId){
    displayName
  }
}
`