import { gql } from "@apollo/client";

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

export const GET_COMPOST_TRACK_ID = gql`
  query getCompostTrackAndUserTracks($userId: UUID!, $datatag: [String]) {
    tracks(first: 1, filter: { dataTags: { contains: $datatag } }) {
      totalCount
      nodes {
        id
      }
    }
  }
`;

export const GET_COMPOST_TRACK_LIST = gql`
  query getCompostTrackAndUserTracks($userId: UUID!, $datatag: [String]) {
    tracks(first: 1, filter: { dataTags: { contains: $datatag } }) {
      totalCount
      nodes {
        id
        trackActions(first: 2, orderBy: TRACK_ORDER_ASC) {
          nodes {
            id
            actionId
            trackId
            trackOrder
            dataTags
            action {
              selfVerifiable
              name
              id
              dataTags
              userActionWeeks(condition: { userId: $userId }) {
                nodes {
                  id
                  actionWeeks
                  lastActionCompletionWeek
                  action {
                    name
                    id
                  }
                }
              }
              userActions(
                condition: { userId: $userId }
                orderBy: UPDATED_AT_DESC
                first: 1
              ) {
                nodes {
                  id
                  userActionItems {
                    nodes {
                      id
                    }
                  }
                  action {
                    id
                  }
                  complete
                  updatedBy
                  updatedAt
                  actionCompleteDate
                  action {
                    name
                    id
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

export const IMPACT_DETAILS = gql`
  query getImpactDetail($actionId: UUID!) {
    action(id: $actionId) {
      id
      impactsByActionImpactActionIdAndImpactId {
        nodes {
          id
          localeStrings {
            richDescription
            description
          }
          dataTags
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
      id
      trackActions {
        nodes {
          id
          track {
            name
          }
        }
      }
    }
  }
`;

export const ACTION_DETAILS = gql`
  query ActionDetail(
    $trackId: UUID!
    $actionId: UUID!
    $userId: UUID!
    $userActionId: UUID!
  ) {
    track(id: $trackId) {
      name
      owner {
        displayName
      }
    }
    action(id: $actionId) {
      objectTypeId
      objectType {
        name
      }
      trackActions(condition: { actionId: $actionId }) {
        nodes {
          featuredOrder
          trackOrder
          dataTags
          track {
            name
          }
        }
      }
      isRecurring
      url
      owner {
        displayName
      }
      objectType {
        name
        objectTypeAttributes(
          orderBy: ATTR_ORDER_ASC
          filter: { attrOrder: { greaterThan: 0 } }
        ) {
          nodes {
            label
          }
        }
      }
      actionImpacts {
        nodes {
          impact {
            dataTags
            name
            type
            unit {
              name
            }
            unitValue
            description
            impactType
            impactObjectType {
              name
            }
            impactUnit {
              name
            }
          }
        }
      }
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
      name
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
          id
          actionGoals {
            nodes {
              id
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
      userActions(
        first: 3
        orderBy: UPDATED_AT_DESC
        condition: { verified: true }
      ) {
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
      actionStatusUserActions: userActions(
        orderBy: UPDATED_AT_DESC
        first: 2
        condition: { userId: $userId }
      ) {
        nodes {
          id
          actionStarted
          verifiedDate
          updatedAt
          complete
          verified
          rejected
          userActionVerifications {
            nodes {
              id
              user {
                userProfile {
                  id
                  localLeaderInfo
                }
              }
              verifierId
              notes
            }
          }
          action {
            selfVerifiable
          }
        }
      }
      myReactions: userActionReactions(condition: { reacterId: $userId }) {
        totalCount
        nodes {
          id
        }
      }
      owner {
        id
        displayName
        profilePicture
        organizationProfileByOrganizationId {
          localeStrings {
            name
          }
          name
          website
        }
      }
      actionItems(orderBy: ITEM_ORDER_ASC, condition: { isActive: true }) {
        nodes {
          url
          isActive
          id
          name
          media
          action {
            id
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
      id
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
        totalCount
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
            isActive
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
              pageDescription
              pageCta
              questionOrder
              localeStrings {
                pageTitle
                pageDescription
                pageCta
              }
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
                  userQuestionTemplateAnswers {
                    totalCount
                    nodes {
                      answer
                    }
                  }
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
        id
        object {
          id
        }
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
      nodes {
        id
      }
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
        image
      }
    }
  }
`;

export const GET_USER_ACTIONS = gql`
  query GetUserActions($userId: UUID!, $trackId: UUID!) {
    userActionWeeks(
      condition: { userId: $userId, trackId: $trackId }
      orderBy: UPDATED_AT_DESC
    ) {
      nodes {
        id
        actionWeeks
        lastActionCompletionWeek
        action {
          name
          id
        }
      }
    }
    userActions(condition: { trackId: $trackId, userId: $userId } orderBy: UPDATED_AT_DESC) {
      totalCount
      nodes {
        id
        actionCompleteDate
        actionId
        track {
          id
          dataTags
          trackActions{
            nodes{
              actionId
              dataTags
            }
          }
        }
        userActionItems{
          nodes{
            id
          }
        }
        complete
        actionId
      }
    }
  }
`;

export const GET_ACTIONS = gql`
  query GetUserActions($trackId: UUID!) {
    userActions(condition: { trackId: $trackId }) {
      totalCount
      nodes {
        id
        track {
          dataTags
        }
        complete
        actionId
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
      owner {
        displayName
      }
    }
    trackActions {
      nodes {
        action {
          dataTags
          title
          id
        }
      }
    }
  }
`;

export const GET_ACTION_NAME = gql`
  query getActionDetailInfo($actionId: UUID!) {
    action(id: $actionId) {
      id
      title
      name
      localeStrings {
        title
      }
      objectType {
        name
        objectTypeAttributes(
          orderBy: ATTR_ORDER_ASC
          filter: { attrOrder: { greaterThan: 0 } }
        ) {
          nodes {
            label
          }
        }
      }
      localeStrings {
        title
      }
    }
  }
`;

export const GET_USER_TRACKS = gql`
  query getUserTrack($userId: UUID!) {
    userTracks(condition: { userId: $userId }) {
      nodes {
        track {
          name
        }
        trackId
        ownerId
      }
    }
  }
`;

export const GET_USER_NAME = gql`
  query getUserName($userId: UUID!) {
    user(id: $userId) {
      id
      userProfile {
        localLeaderInfo
      }
      displayName
    }
  }
`;
export const FilterCompare = gql`
  query FilteredTrackbyDataTags($dataTags: [String]) {
    tracks(filter: { dataTags: { overlaps: $dataTags } }) {
      totalCount
      nodes {
        id
        name
        dataTags
      }
    }
  }
`;

export const GET_TRACK_ACTIONS = gql`
  query getTrackInfo($trackId: UUID!) {
    track(id: $trackId) {
      trackActions {
        nodes {
          actionId
          dataTags
        }
      }
    }
  }
`;
export const All_Track_Action=gql`
query ActionDetails{
  getActionDetails{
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
    userActions{
      id
      complete
      actionCompleteDate
      userActionItems{
        id
        
      }
    }
    localeString{
      name
      title
      rewardAmountText
    }
  }
}`;
export const GET_COMPOST_TRACK = gql`
  query getCompostTrackAndUserTracks($userId: UUID!, $datatag: [String]) {
    userTracks(
      condition: { userId: $userId }
      filter: { joinedAt: { isNull: false } }
      orderBy: UPDATED_BY_ASC
    ) {
      totalCount
      nodes {
        trackId
        user {
          displayName
          profilePicture
        }
      }
    }
    tracks(first: 1, filter: { dataTags: { contains: $datatag } }) {
      totalCount
      nodes {
        id
        trackActions(orderBy: TRACK_ORDER_ASC) {
          nodes {
            id
            actionId
            trackId
            trackOrder
            dataTags
            action {
              selfVerifiable
              name
              id
              dataTags
              userActionWeeks(condition: { userId: $userId }) {
                nodes {
                  id
                  actionWeeks
                  lastActionCompletionWeek
                  action {
                    name
                    id
                  }
                }
              }
              userActions(
                condition: { userId: $userId }
                orderBy: UPDATED_AT_DESC
                first: 1
              ) {
                nodes {
                  id
                  userActionItems {
                    nodes {
                      id
                    }
                  }
                  action {
                    id
                  }
                  complete
                  updatedBy
                  updatedAt
                  actionCompleteDate
                  action {
                    name
                    id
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