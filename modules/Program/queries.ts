import { gql } from "@apollo/client";

export const GET_USER_PROGRAM_TRACKS = gql`
  query getUserTracks($trackId: UUID!, $userId: UUID!) {
    userTracks(
      condition: { userId: $userId, trackId: $trackId }
      filter: { joinedAt: { isNull: false } }
    ) {
      nodes {
        userId
        id
      }
    }
  }
`;

export const GET_GROUPS = gql`
  query getGroups($location: GeoJSON) {
    groups(filter: { bounds: { contains: $location } }) {
      nodes {
        id
        name
      }
    }
  }
`;

export const GET_COMPST_MVP_TRACK = gql`
  query getCompostMVPTrack($datatag: [String]) {
    tracks(first: 1, filter: { dataTags: { contains: $datatag } }) {
      totalCount
      nodes {
        id
      }
    }
  }
`;

export const GET_PROGRAM_TRACK_MEMBERS = gql`
  query GetProgramTrackMembers($trackId: UUID!) {
    track(id: $trackId) {
      id
      userTracks(
        condition: { isPartner: false }
        orderBy: CREATED_AT_DESC
        first: 4
        filter: { joinedAt: { isNull: false } }
      ) {
        totalCount
        nodes {
          id
          user {
            displayName
            profilePicture
          }
        }
      }
    }
  }
`;

export const GET_USER_MEMBERSHIP = gql`
  query getUserMemberships($id: UUID!) {
    user(id: $id) {
      id
      membershipsByActorId {
        nodes {
          id
          entity {
            displayName
          }
        }
      }
    }
  }
`;

export const IS_CURRENT_USER_GROUP_LEADER = gql`
  query IsCurrentUserLocalLeader($trackId: UUID!, $userId: UUID!) {
    tracks(condition: { id: $trackId }) {
      nodes {
        name
        groupsByTrackGroupTrackIdAndGroupId {
          totalCount
          nodes {
            groupMembershipsByEntityId(
              condition: { isOwner: true, actorId: $userId }
            ) {
              nodes {
                id
                entity {
                  name
                }
                actor {
                  profilePicture
                  userProfile {
                    localLeaderInfo
                  }
                  displayName
                }
              }
            }
          }
        }
      }
    }
  }
`;

export const IS_CURRENT_USER_MEMBER_OF_ANY_GROUP = gql`
  query isCurrentUserGroupMemberOfAnyGroup($userId: UUID!) {
    groupMemberships(condition: { actorId: $userId, isOwner: true }) {
      nodes {
        actor {
          profilePicture
          userProfile {
            localLeaderInfo
          }
          displayName
          profilePicture
        }
        entity {
          name
          description
          id
          tracksByTrackGroupGroupIdAndTrackId {
            nodes {
              name
              id
            }
          }
        }
      }
    }
  }
`;

export const GET_PROGRAM_LOCALE_LEADER = gql`
  query getLocalLeaders($trackId: UUID!, $location: GeoJSON) {
    tracks(condition: { id: $trackId }) {
      nodes {
        id
        name
        groupsByTrackGroupTrackIdAndGroupId(
          filter: { bounds: { contains: $location } }
        ) {
          nodes {
            id
            name
            groupMembershipsByEntityId(condition: { isOwner: true }) {
              nodes {
                id
                entityId
                isOwner
                actor {
                  id
                  profilePicture
                  displayName
                  userProfile {
                    localLeaderInfo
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

export const IS_USER_LIES_IN_POLYGON = gql`
  query eventPhotoUploadValidation(
    $actionItemId: UUID!
    $photoLocation: GeoJSON!
  ) {
    actionItems(
      condition: { id: $actionItemId }
      filter: { poly: { contains: $photoLocation } }
    ) {
      nodes {
        id
        poly {
          geojson
        }
        location {
          geojson
        }
      }
    }
  }
`;

export const IS_USER_LIES_IN_POLYGON_FOR_HOME_LOCATION = gql`
  query homePhotoUploadValidation($userId: UUID!, $photoLocation: GeoJSON!) {
    userSettings(
      condition: { userId: $userId }
      filter: { bounds: { contains: $photoLocation } }
    ) {
      nodes {
        createdAt
        bounds {
          geojson
        }
        location {
          geojson
        }
      }
    }
  }
`;

export const GET_USER_LOCATION_BY_COORDS = gql`
  query getUserLocation($userId: UUID!) {
    userLocations(condition: { userId: $userId }, orderBy: UPDATED_AT_DESC) {
      nodes {
        name
        coords {
          geojson
        }
        id
      }
    }
  }
`;
export const GET_USER_SETTING_ID = gql`
  query getID($userId: UUID!) {
    userSettings(condition: { userId: $userId }) {
      nodes {
        id
      }
    }
  }
`;
export const GET_USER_LOCATION = gql`
  query userLocation($userId: UUID!) {
    userSettings(condition: { userId: $userId }) {
      nodes {
        bounds {
          geojson
        }
        location {
          geojson
        }
      }
    }
  }
`;

export const GET_USER_EMAIL = gql`
  query getUserEmail($userId: UUID!) {
    getCurrentUser {
      userSetting {
        firstName
        lastName
      }
    }
    user(id: $userId) {
      id
      emailsByOwnerId {
        nodes {
          email
        }
      }
    }
  }
`;

export const GET_USER_JOINED_TRACKS = gql`
  query getJoinedTrack($userId: UUID!) {
    userTracks(condition: { userId: $userId }, orderBy: UPDATED_BY_ASC) {
      totalCount
      nodes {
        trackId
        user {
          displayName
          profilePicture
        }
      }
    }
  }
`;

export const GET_PROGRAM_TRACKS = gql`
  query programTracks($userId: UUID!, $location: GeoJSON) {
    userTracks(condition: { userId: $userId }, orderBy: UPDATED_BY_ASC) {
      totalCount
      nodes {
        trackId
        user {
          displayName
          profilePicture
        }
      }
    }
    completedUserActions: userActions(
      condition: { userId: $userId, complete: true }
      orderBy: UPDATED_AT_DESC
    ) {
      nodes {
        action {
          isRecurring
          recurringInterval {
            days
            minutes
            hours
            months
          }
          trackActions {
            nodes {
              trackOrder
            }
          }
          title
          id
          isRecurring
        }
        updatedAt
        complete
      }
    }
    userActions(
      condition: { userId: $userId, objectId: null }
      orderBy: UPDATED_AT_DESC
    ) {
      nodes {
        trackId
        objectId
        complete
        action {
          title
          recurringInterval {
            days
          }
          id
          isRecurring
        }
        updatedAt
      }
    }
    tracks(
      filter: {
        or: [
          { isBounds: { equalTo: false } }
          { bounds: { contains: $location } }
        ]
        feedOrder: { isNull: false }
      }
      orderBy: FEED_ORDER_ASC
    ) {
      totalCount
      nodes {
        id
        partnerTrue: userTracks(
          first: 4
          orderBy: UPDATED_BY_ASC
          condition: { isPartner: true }
        ) {
          totalCount
          nodes {
            id
            user {
              id
              displayName
              profilePicture
            }
          }
        }
        userTracks(
          orderBy: UPDATED_BY_ASC
          filter: { joinedAt: { isNull: false } }
          first: 4
          condition: { isPartner: false }
        ) {
          totalCount
          nodes {
            id
            user {
              id
              displayName
              profilePicture
            }
          }
        }
        groupsByTrackGroupTrackIdAndGroupId(
          filter: { bounds: { contains: $location } }
        ) {
          nodes {
            name
            groupMembershipsByEntityId(
              condition: { isOwner: true, actorId: $userId }
            ) {
              nodes {
                id
                entityId
                actor {
                  id
                  profilePicture
                  displayName
                  userProfile {
                    localLeaderInfo
                  }
                  profilePicture
                }
              }
            }
          }
        }
        ownerId
        feedOrder
        dataTags
        id
        trackGroups {
          nodes {
            group {
              id
              groupMembersByEntityId {
                nodes {
                  isAdmin
                  actor {
                    displayName
                    profilePicture
                  }
                }
              }
            }
          }
        }
        name
        localeStrings {
          name
          description
          richDescription
        }
        id
        feedOrder
        owner {
          profilePicture
          displayName
        }
        photo
        icon
        objects(condition: { ownerId: $userId }) {
          totalCount
          nodes {
            id
            createdAt
            name
            description
            photo
            track {
              name
            }
            type {
              name
              tracks {
                totalCount
                nodes {
                  ownerId
                  name
                  dataTags
                  trackActions(orderBy: TRACK_ORDER_ASC) {
                    nodes {
                      trackOrder
                      action {
                        id
                        localeStrings {
                          title
                          discoveryDescription
                        }
                        title
                        discoveryDescription
                        timeRequired {
                          days
                          hours
                          months
                          minutes
                        }
                        callToAction
                        description
                        photo
                        isRecurring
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
              impactsByImpactObjectTypeId {
                nodes {
                  name
                  dataTags
                  description
                  richDescription
                  impactUnitValue
                  unitValue
                }
              }
              objectTypeAttributes {
                nodes {
                  name
                  objectTypeValuesByAttrId {
                    nodes {
                      name
                      objectTypeValueTracks {
                        nodes {
                          trackId
                          track {
                            ownerId
                            type {
                              name
                            }
                            name
                            trackActions(orderBy: TRACK_ORDER_ASC) {
                              nodes {
                                action {
                                  id
                                  localeStrings {
                                    title
                                    callToAction
                                    discoveryDescription
                                  }
                                  title
                                  discoveryDescription
                                  timeRequired {
                                    days
                                    hours
                                    months
                                    minutes
                                  }
                                  description
                                  photo
                                  isRecurring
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
                    }
                  }
                }
              }
            }
            objectAttributes {
              nodes {
                text
                objectTypeAttribute {
                  name
                }
                value {
                  id
                  name
                }
              }
            }
          }
        }
        trackActions(orderBy: TRACK_ORDER_ASC) {
          nodes {
            action {
              userActions(
                orderBy: UPDATED_AT_DESC
                condition: { userId: $userId }
              ) {
                nodes {
                  complete
                  actionStarted
                }
              }
              startDate
              endDate
              localeStrings {
                title
                discoveryDescription
                callToAction
              }
              tags
              title
              callToAction
              dataTags
              url
              discoveryDescription
              discoveryHeader
              id
              title
            }
          }
        }
      }
    }
  }
`;

export const GET_PROGRAM_WHO_COMPLETED = gql`
  query getProgramWhoComplete($location: GeoJSON, $trackId: UUID!) {
    tracks(condition: { id: $trackId, bounds: $location }) {
      nodes {
        groupsByTrackGroupTrackIdAndGroupId(condition: { bounds: $location }) {
          nodes {
            groupMembersByEntityId {
              totalCount
              nodes {
                id
                actor {
                  id
                  profilePicture
                  displayName
                }
              }
            }
          }
        }
      }
    }
  }
`;

export const GET_PROGRAM_MEMBERS = gql`
  query getGroupMembers($groupId: UUID!) {
    group(id: $groupId) {
      name
      usersByGroupMemberEntityIdAndActorId(orderBy: CREATED_AT_DESC) {
        totalCount
        nodes {
          displayName
          profilePicture
          createdAt
          id
        }
      }
    }
  }
`;

export const GET_PROGRAM_ACTION_IN_PROGRESS = gql`
  query getActionsInProgress($groupId: UUID!, $trackId: UUID!) {
    group(id: $groupId) {
      id
      name
      usersByGroupMemberEntityIdAndActorId(orderBy: UPDATED_AT_DESC) {
        totalCount
        nodes {
          id
          displayName
          userActions(
            condition: { complete: false, trackId: $trackId }
            orderBy: CREATED_AT_DESC
          ) {
            nodes {
              complete
              userActionItems(
                first: 1
                condition: { complete: true }
                orderBy: CREATED_AT_DESC
              ) {
                nodes {
                  id
                  action {
                    localeStrings {
                      title
                    }
                  }
                  complete
                  user {
                    displayName
                    createdAt
                    profilePicture
                  }
                  createdAt
                }
              }
            }
          }
        }
      }
    }
  }
`;

export const GET_NEED_TO_VERIFY_ACTIONS = gql`
  query getGroupActionsForVerification($groupId: UUID!, $trackId: UUID!) {
    group(id: $groupId) {
      id
      usersByGroupMemberEntityIdAndActorId {
        totalCount
        nodes {
          id
          displayName
          userActions(
            orderBy: UPDATED_AT_ASC
            condition: { complete: true, trackId: $trackId }
            filter: {
              verified: { notEqualTo: true }
              or: { rejected: { notEqualTo: true } }
            }
          ) {
            nodes {
              object {
                track {
                  name
                }
              }
              track {
                localeStrings {
                  name
                }
              }
              updatedAt
              createdAt
              id
              verified
              rejected
              action {
                id
                name
                userActions(
                  first: 1
                  condition: { complete: true }
                  orderBy: UPDATED_AT_DESC
                ) {
                  nodes {
                    userActionItemVerifications {
                      nodes {
                        actionItem {
                          name
                          callToAction
                          itemOrder
                        }
                        notes
                      }
                    }
                  }
                }
                owner {
                  organizationProfileByOrganizationId {
                    localeStrings {
                      name
                    }
                  }
                }
                title
                localeStrings {
                  title
                  description
                  callToAction
                  discoveryDescription
                  notificationText
                }
                photo
              }
              user {
                id
                emailsByOwnerId {
                  nodes {
                    email
                  }
                }
                profilePicture
                displayName
              }
              userActionItems(condition: { complete: true }) {
                nodes {
                  rejected
                  createdAt
                  id
                  object {
                    name
                    type {
                      name
                    }
                    photo
                    objectAttributes {
                      nodes {
                        value {
                          name
                        }
                        objectTypeAttribute {
                          name
                        }
                      }
                    }
                  }
                  userForms {
                    nodes {
                      userAnswers {
                        nodes {
                          id
                          question {
                            localeStrings {
                              label
                              name
                            }
                            id
                            name
                          }
                          questionId
                          numeric
                          text
                        }
                      }
                      form {
                        formQuestions(orderBy: QUESTION_ORDER_ASC) {
                          nodes {
                            questionOrder
                            question {
                              id
                              name
                            }
                          }
                        }
                        questions {
                          totalCount
                          nodes {
                            id
                            name
                          }
                        }
                      }
                    }
                  }
                  user {
                    id
                    emailsByOwnerId {
                      nodes {
                        email
                      }
                    }
                    profilePicture
                    displayName
                  }
                  actionItem {
                    name
                    itemOrder
                    itemType {
                      slug
                    }
                    timeRequired {
                      hours
                      minutes
                      seconds
                      days
                      months
                      years
                    }
                    localeStrings {
                      notificationText
                      callToAction
                    }
                    selfVerifiable
                  }
                  verified
                  image
                  action {
                    name
                    localeStrings {
                      title
                      callToAction
                      discoveryDescription
                      notificationText
                    }
                    photo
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

export const GET_PROGRAM_IMPACTS_LIST = gql`
  query getProgramImpactsWithDataTags($trackId: UUID!) {
    trackActions(condition: { trackId: $trackId }) {
      nodes {
        action {
          id
          title
          userActions(
            condition: { verified: true, complete: true, trackId: $trackId }
          ) {
            totalCount
          }
          impactsByActionImpactActionIdAndImpactId {
            nodes {
              impactUnitValue
              description
              name
              id
              dataTags
              localeStrings {
                description
              }
            }
          }
        }
      }
    }
  }
`;

export const GET_PROGRAM_OBJECT_CARE_ACTIONS = gql`
  query getProgramObjectCareActions(
    $trackId: UUID!
    $userId: UUID
    $typeId: UUID
    $ownerId: UUID!
  ) {
    userActions(
      condition: { userId: $userId, complete: true }
      orderBy: UPDATED_AT_DESC
    ) {
      nodes {
        action {
          isRecurring
          recurringInterval {
            days
            minutes
            hours
            months
          }
          trackActions {
            nodes {
              trackOrder
            }
          }
          title
          id
          isRecurring
        }
        updatedAt
        complete
      }
    }
    track(id: $trackId) {
      id
      name
      objects(condition: { ownerId: $userId }) {
        totalCount
        nodes {
          objectAttributes {
            nodes {
              text
              objectTypeAttribute {
                name
              }
              value {
                id
                name
              }
            }
          }
          createdAt
          id
          name
          description
          photo
          track {
            name
          }
          type {
            name
            impactsByImpactObjectTypeId {
              nodes {
                name
                dataTags
                description
                richDescription
                impactUnitValue
                unitValue
              }
            }
            objectTypeAttributes {
              nodes {
                name
                objectTypeValuesByAttrId {
                  nodes {
                    name
                    objectTypeValueTracks(condition: { ownerId: $ownerId }) {
                      nodes {
                        trackId
                        track {
                          type {
                            name
                          }
                          name
                          trackActions(orderBy: TRACK_ORDER_ASC) {
                            nodes {
                              action {
                                id
                                userActions(
                                  first: 2
                                  orderBy: UPDATED_AT_DESC
                                  condition: { userId: $userId }
                                ) {
                                  totalCount
                                }
                                localeStrings {
                                  title
                                  discoveryDescription
                                }
                                name
                                callToAction
                                tags
                                title
                                discoveryDescription
                                timeRequired {
                                  days
                                  hours
                                  months
                                  minutes
                                }
                                description
                                photo
                                isRecurring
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
                  }
                }
              }
            }
            tracks(condition: { typeId: $typeId, ownerId: $ownerId }) {
              totalCount
              nodes {
                name
                dataTags
                trackActions(orderBy: TRACK_ORDER_ASC) {
                  nodes {
                    trackOrder
                    action {
                      id
                      userActions(
                        first: 2
                        orderBy: UPDATED_AT_DESC
                        condition: { userId: $userId }
                      ) {
                        totalCount
                      }
                      localeStrings {
                        title
                        discoveryDescription
                      }
                      name
                      callToAction
                      tags
                      title
                      discoveryDescription
                      timeRequired {
                        days
                        hours
                        months
                        minutes
                      }
                      description
                      photo
                      isRecurring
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
        }
      }
    }
  }
`;

export const GET_PROGRAM_TRACK_ACTIONS = gql`
  query GetFeaturedTracks($trackId: UUID!, $userId: UUID, $location: GeoJSON) {
    impacts {
      nodes {
        impactUnitValue
        description
      }
    }
    track(id: $trackId) {
      partnerTrue: userTracks(
        first: 4
        orderBy: UPDATED_BY_ASC
        condition: { isPartner: true }
      ) {
        totalCount
        nodes {
          trackId
          id
          user {
            displayName
            profilePicture
          }
        }
      }
      localeStrings {
        name
        description
        discoveryDescription
      }
      ownerId
      groupsByTrackGroupTrackIdAndGroupId(
        filter: { bounds: { contains: $location } }
      ) {
        nodes {
          description
          name
          id
          groupMembershipsByEntityId(condition: { isOwner: true }) {
            nodes {
              id
              actor {
                id
                profilePicture
                userProfile {
                  localLeaderInfo
                }
                displayName
                profilePicture
              }
            }
          }
        }
      }
      icon
      feedOrder
      dataTags
      name
      id
      owner {
        profilePicture
        displayName
      }
      isPrivate
      description
      photo
      trackActions(orderBy: TRACK_ORDER_ASC) {
        nodes {
          actionId
          action {
            selfVerifiable
            startDate
            endDate
            localeStrings {
              title
              discoveryDescription
              callToAction
            }
            owner {
              displayName
            }
            actionImpacts {
              nodes {
                impact {
                  dataTags
                  name
                  unit {
                    id
                    name
                  }
                  type
                  unitValue
                  description
                }
              }
            }
            tags
            title
            callToAction
            dataTags
            url
            discoveryDescription
            discoveryHeader
            id
            photo
            title
            allUserActions: userActions(
              orderBy: UPDATED_AT_DESC
              condition: { verified: true }
            ) {
              totalCount
              nodes {
                id
                user {
                  id
                  displayName
                  profilePicture
                  userSetting {
                    zip
                  }
                }
                action {
                  title
                }
                complete
                actionStarted
                updatedAt
              }
            }
            userActions(
              first: 2
              orderBy: UPDATED_AT_DESC
              condition: { userId: $userId }
            ) {
              totalCount
              nodes {
                id
                user {
                  id
                  displayName
                  profilePicture
                  userSetting {
                    zip
                  }
                }
                action {
                  title
                  selfVerifiable
                }
                verified
                complete
                rejected
                actionStarted
                updatedAt
              }
            }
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

export const GET_SOCIAL_ACTION_AND_IMPACT = gql`
  query getSocialActionsAndImpacts($trackId: UUID!) {
    userActions(
      first: 10
      orderBy: UPDATED_AT_DESC
      condition: { complete: true, trackId: $trackId }
    ) {
      nodes {
        id
        updatedAt
        user {
          displayName
          profilePicture
        }
        track {
          name
          id
        }
        action {
          ownerId
          dataTags
          id
          title
          activityFeedText
          localeStrings {
            activityFeedText
          }
          impactsByActionImpactActionIdAndImpactId(
            filter: { dataTags: { contains: "order-1" } }
          ) {
            nodes {
              id
              description
              localeStrings {
                description
              }
              impactUnitValue
            }
          }
        }
      }
    }
  }
`;

export const GET_SINGLE_TRACK_NAME = gql`
  query getTrackName($trackId: UUID!) {
    track(id: $trackId) {
      name
    }
  }
`;

export const GET_USER_JOINED_AND_COMPOST_TRACK = gql`
  query getUserJoinedTrack($userId: UUID!, $datatag: [String]) {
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
      }
    }
  }
`;

export const GET_SINGLE_ACTION_NAME = gql`
  query getActionName($actionId: UUID!) {
    action(id: $actionId) {
      title
    }
  }
`;

export const GET_LOCAL_PARTNERS_DATA = gql`
  query LocalPartnersData($userId: UUID!, $location: GeoJSON) {
    organizationProfiles(
      filter: { id: { notEqualTo: "dc93ceff-9f37-434a-9eca-d4c39bff7933" } }
    ) {
      totalCount
      nodes {
        id
        localeStrings {
          name
          description
        }
        name
        description
        organization {
          id
          profilePicture
          tracks: tracksByOwnerId(
            filter: {
              or: [
                { isBounds: { equalTo: false } }
                { bounds: { contains: $location } }
              ]
              feedOrder: { isNull: false }
            }
            orderBy: FEED_ORDER_ASC
          ) {
            totalCount
            nodes {
              partnerTrue: userTracks(
                first: 4
                orderBy: UPDATED_BY_ASC
                condition: { isPartner: true }
              ) {
                totalCount
                nodes {
                  id
                  user {
                    id
                    displayName
                    profilePicture
                  }
                }
              }
              userTracks(
                orderBy: UPDATED_BY_ASC
                filter: { joinedAt: { isNull: false } }
                first: 4
                condition: { isPartner: false }
              ) {
                totalCount
                nodes {
                  id
                  user {
                    id
                    displayName
                    profilePicture
                  }
                }
              }
              groupsByTrackGroupTrackIdAndGroupId(
                filter: { bounds: { contains: $location } }
              ) {
                nodes {
                  name
                  groupMembershipsByEntityId(
                    condition: { isOwner: true, actorId: $userId }
                  ) {
                    nodes {
                      id
                      entityId
                      actor {
                        id
                        profilePicture
                        displayName
                        userProfile {
                          localLeaderInfo
                        }
                        profilePicture
                      }
                    }
                  }
                }
              }
              ownerId
              feedOrder
              id
              trackGroups {
                nodes {
                  group {
                    id
                    groupMembersByEntityId {
                      nodes {
                        isAdmin
                        actor {
                          displayName
                          profilePicture
                        }
                      }
                    }
                  }
                }
              }
              name
              localeStrings {
                name
                description
                richDescription
              }
              id
              feedOrder
              owner {
                profilePicture
                displayName
              }
              photo
              icon
              objects(condition: { ownerId: $userId }) {
                totalCount
                nodes {
                  id
                  createdAt
                  name
                  description
                  photo
                  track {
                    name
                  }
                  type {
                    name
                    tracks {
                      totalCount
                      nodes {
                        ownerId
                        name
                        dataTags
                        trackActions(orderBy: TRACK_ORDER_ASC) {
                          nodes {
                            trackOrder
                            action {
                              id
                              localeStrings {
                                title
                                discoveryDescription
                              }
                              title
                              discoveryDescription
                              timeRequired {
                                days
                                hours
                                months
                                minutes
                              }
                              callToAction
                              description
                              photo
                              isRecurring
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
                    impactsByImpactObjectTypeId {
                      nodes {
                        name
                        dataTags
                        description
                        richDescription
                        impactUnitValue
                        unitValue
                      }
                    }
                    objectTypeAttributes {
                      nodes {
                        name
                        objectTypeValuesByAttrId {
                          nodes {
                            name
                            objectTypeValueTracks {
                              nodes {
                                trackId
                                track {
                                  ownerId
                                  type {
                                    name
                                  }
                                  name
                                  trackActions(orderBy: TRACK_ORDER_ASC) {
                                    nodes {
                                      action {
                                        id
                                        localeStrings {
                                          title
                                          callToAction
                                          discoveryDescription
                                        }
                                        title
                                        discoveryDescription
                                        timeRequired {
                                          days
                                          hours
                                          months
                                          minutes
                                        }
                                        description
                                        photo
                                        isRecurring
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
                          }
                        }
                      }
                    }
                  }
                  objectAttributes {
                    nodes {
                      text
                      objectTypeAttribute {
                        name
                      }
                      value {
                        id
                        name
                      }
                    }
                  }
                }
              }
              trackActions(orderBy: TRACK_ORDER_ASC) {
                nodes {
                  action {
                    userActions(
                      orderBy: UPDATED_AT_DESC
                      condition: { userId: $userId }
                    ) {
                      nodes {
                        complete
                        actionStarted
                      }
                    }
                    startDate
                    endDate
                    localeStrings {
                      title
                      discoveryDescription
                      callToAction
                    }
                    tags
                    title
                    callToAction
                    dataTags
                    url
                    discoveryDescription
                    discoveryHeader
                    id
                    title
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

export const GET_PARTNER_TRACK_DATA = gql`
  query LocalPartnerTrackData($orgId: UUID!, $location: GeoJSON) {
    organizationProfile(id: $orgId) {
      id
      name
      localeStrings {
        name
        description
      }
      organization {
        id
        profilePicture
        tracks: tracksByOwnerId(
          filter: {
            or: [
              { isBounds: { equalTo: false } }
              { bounds: { contains: $location } }
            ]
            feedOrder: { isNull: false }
          }
          orderBy: FEED_ORDER_ASC
        ) {
          totalCount
          nodes {
            partnerTrue: userTracks(
              first: 4
              orderBy: UPDATED_BY_ASC
              condition: { isPartner: true }
            ) {
              totalCount
              nodes {
                id
                user {
                  id
                  displayName
                  profilePicture
                }
              }
            }
            userTracks(
              orderBy: UPDATED_BY_ASC
              filter: { joinedAt: { isNull: false } }
              first: 4
              condition: { isPartner: false }
            ) {
              totalCount
              nodes {
                id
                user {
                  id
                  displayName
                  profilePicture
                }
              }
            }
            ownerId
            id
            name
            localeStrings {
              name
              description
              richDescription
            }
            owner {
              profilePicture
              displayName
            }
            photo
            icon
          }
        }
      }
    }
  }
`;

export const AVAILABLE_PATH = gql`
  query partnerTrackData($location: GeoJSON) {
    tracks(
      filter: {
        or: [
          { isBounds: { equalTo: false } }
          { bounds: { contains: $location } }
        ]
        feedOrder: { isNull: false }
      }
      orderBy: FEED_ORDER_ASC
    ) {
      totalCount
    }
  }
`;

export const DATA_TAGS = gql`
  query {
    dataTags(filter: { name: { like: "explore-%" } }) {
      totalCount
      nodes {
        localeStrings {
          langCode
          name
        }
        name
      }
    }
  }
`;
export const GET_USER = gql`
  query FilteredTrackbyDataTags($dataags: [String], $location: GeoJSON) {
    tracks(
      filter: {
        or: [
          { isBounds: { equalTo: false } }
          { bounds: { contains: $location } }
        ]
        feedOrder: { isNull: false }
        dataTags: { overlaps: $dataags }
      }
    ) {
      totalCount
      nodes {
        id
        name
        dataTags
        feedOrder
      }
    }
  }
`;

export const FILTERD_TRACKS_ACTION_LIST = gql`
  query FilteredTrackActionsbyDataTags(
    $datatags: [String]
    $userId: UUID
    $location: GeoJSON
  ) {
    trackActions(
      filter: { dataTags: { overlaps: $datatags } }
      orderBy: UPDATED_AT_DESC
      condition: { hideFromSearch: false }
    ) {
      totalCount
      nodes {
        id
        trackId
        track {
          name
        }
        actionId
        action {
          allUserActions: userActions(
            orderBy: UPDATED_AT_DESC
            condition: { verified: true }
          ) {
            totalCount
            nodes {
              id
              user {
                id
                displayName
                profilePicture
                userSetting {
                  zip
                }
              }
              action {
                title
              }
              complete
              actionStarted
              updatedAt
            }
          }
          userActions(
            first: 2
            orderBy: UPDATED_AT_DESC
            condition: { userId: $userId }
          ) {
            nodes {
              id
              user {
                id
                displayName
                profilePicture
                userSetting {
                  zip
                }
              }
              action {
                title
                selfVerifiable
              }
              verified
              complete
              rejected
              actionStarted
              updatedAt
            }
          }
          id
          photo
          dataTags
          endDate
          localeStrings {
            discoveryDescription
            name
            title
            description
          }
          name
          timeRequired {
            minutes
            hours
          }
        }
        dataTags
      }
    }
    tracks(
      orderBy: FEED_ORDER_ASC
      condition: { hideFromSearch: false }
      filter: {
        or: [
          { isBounds: { equalTo: false } }
          { bounds: { contains: $location } }
        ]
        feedOrder: { isNull: false }
        dataTags: { overlaps: $datatags }
      }
    ) {
      totalCount
      nodes {
        partnerTrue: userTracks(
          first: 4
          orderBy: UPDATED_BY_ASC
          condition: { isPartner: true }
        ) {
          totalCount
          nodes {
            id
            user {
              displayName
              profilePicture
            }
          }
        }
        owner {
          profilePicture
          displayName
          id
        }
        ownerId
        userTracks(
          condition: { isPartner: false }
          orderBy: UPDATED_AT_DESC
          first: 4
          filter: { joinedAt: { isNull: false } }
        ) {
          totalCount
          nodes {
            id
            user {
              displayName
              profilePicture
            }
          }
        }
        id
        name
        localeStrings {
          richDescription
          description
          name
        }
        photo
        dataTags
        feedOrder
      }
    }
  }
`;

export const GET_ALL_DEFAULT_ACTIONS = gql`
  query defaultTrackActions {
    trackActions(orderBy: UPDATED_AT_DESC) {
      nodes {
        track {
          name
          dataTags
        }
        trackId
        actionId
      }
    }
  }
`;
export const GET_ALL_ACTIONS = gql`
  query getAllAction($userId: UUID) {
    trackActions(
      filter: { dataTags: { overlaps: ["featured-content"] } }
      orderBy: FEATURED_ORDER_ASC
      condition: { hideFromSearch: false }
    ) {
      totalCount
      nodes {
        id
        trackId
        track {
          name
        }
        actionId
        action {
          selfVerifiable
          startDate
          endDate
          tags
          title
          id
          callToAction
          dataTags
          allUserActions: userActions(
            orderBy: UPDATED_AT_DESC
            condition: { verified: true }
          ) {
            totalCount
            nodes {
              id
              user {
                id
                displayName
                profilePicture
                userSetting {
                  zip
                }
              }
              action {
                title
              }
              complete
              actionStarted
              updatedAt
            }
          }
          userActions(
            first: 2
            orderBy: UPDATED_AT_DESC
            condition: { userId: $userId }
          ) {
            totalCount
            nodes {
              id
              user {
                id
                displayName
                profilePicture
                userSetting {
                  zip
                }
              }
              action {
                title
                selfVerifiable
              }
              verified
              complete
              rejected
              actionStarted
              updatedAt
            }
          }
          id
          name
          localeStrings {
            description
            discoveryDescription
            name
            title
            callToAction
            activityFeedText
          }
          photo
          timeRequired {
            minutes
            hours
          }
        }
        dataTags
      }
    }
  }
`;
export const Climate_Action = gql`
  query getAllClimateAction(
    $userId: UUID
    $climateInterest: [ClimateInterest!]
  ) {
    trackActions(
      filter: { climateInterest: { in: $climateInterest } }
      orderBy: FEATURED_ORDER_ASC
      condition: { hideFromSearch: false }
    ) {
      totalCount
      nodes {
        id
        climateInterest
        trackId
        track {
          name
        }
        actionId
        action {
          selfVerifiable
          startDate
          endDate
          tags
          title
          id
          callToAction
          dataTags
          allUserActions: userActions(
            orderBy: UPDATED_AT_DESC
            condition: { verified: true }
          ) {
            totalCount
            nodes {
              id
              user {
                id
                displayName
                profilePicture
                userSetting {
                  zip
                }
              }
              action {
                title
              }
              complete
              actionStarted
              updatedAt
            }
          }
          userActions(
            first: 2
            orderBy: UPDATED_AT_DESC
            condition: { userId: $userId }
          ) {
            totalCount
            nodes {
              id
              user {
                id
                displayName
                profilePicture
                userSetting {
                  zip
                }
              }
              action {
                title
                selfVerifiable
              }
              verified
              complete
              rejected
              actionStarted
              updatedAt
            }
          }
          id
          name
          localeStrings {
            description
            discoveryDescription
            name
            title
            callToAction
            activityFeedText
          }
          photo
          timeRequired {
            minutes
            hours
          }
        }
        dataTags
      }
    }
  }
`;
export const GET_Climate_Impact_Image = gql`
  query getClimateImpactImage($climateInterest: [ClimateInterest!]) {
    impacts(
      orderBy: FEED_ORDER_ASC
      filter: { climateInterest: { in: $climateInterest } }
    ) {
      nodes {
        image
        feedOrder
        dataTags
      }
    }
  }
`;
export const GET_Impact_Images = gql`
  query getImpactImage {
    impacts(
      orderBy: FEED_ORDER_ASC
      filter: { dataTags: { contains: "homepage-impact" } }
    ) {
      nodes {
        image
        feedOrder
        dataTags
      }
    }
  }
`;

export const GET_PATH_PREVIEW_TRACK = gql`
  query pathPreview($trackId: UUID!, $userId: UUID!) {
    userTracks(condition: { userId: $userId }, orderBy: UPDATED_BY_ASC) {
      totalCount
      nodes {
        trackId
        userId
      }
    }
    track(id: $trackId) {
      partnerTrue: userTracks(
        first: 4
        orderBy: UPDATED_BY_ASC
        condition: { isPartner: true }
      ) {
        totalCount
        nodes {
          id
          user {
            displayName
            profilePicture
          }
        }
      }
      owner {
        id
        profilePicture
        displayName
      }
      ownerId
      userTracks(
        condition: { isPartner: false, trackId: $trackId }
        orderBy: UPDATED_AT_DESC
        first: 4
        filter: { joinedAt: { isNull: false } }
      ) {
        totalCount
        nodes {
          id
          user {
            displayName
            profilePicture
          }
        }
      }
      id
      name
      localeStrings {
        name
        description
        richDescription
      }
      photo
      dataTags
      feedOrder
    }
  }
`;

export const GET_All_Track_and_Action = gql`
  query TracksAndTrackActions($userId: UUID, $location: GeoJSON) {
    trackActions(
      orderBy: UPDATED_AT_DESC
      condition: { hideFromSearch: false }
    ) {
      totalCount
      nodes {
        id
        trackId
        track {
          name
        }
        actionId
        action {
          allUserActions: userActions(
            orderBy: UPDATED_AT_DESC
            condition: { verified: true }
          ) {
            totalCount
            nodes {
              id
              user {
                id
                displayName
                profilePicture
                userSetting {
                  zip
                }
              }
              action {
                title
              }
              complete
              actionStarted
              updatedAt
            }
          }
          userActions(
            first: 2
            orderBy: UPDATED_AT_DESC
            condition: { userId: $userId }
          ) {
            nodes {
              id
              user {
                id
                displayName
                profilePicture
                userSetting {
                  zip
                }
              }
              action {
                title
                selfVerifiable
              }
              verified
              complete
              rejected
              actionStarted
              updatedAt
            }
          }
          endDate
          dataTags
          id
          photo
          localeStrings {
            discoveryDescription
            name
            title
            description
          }
          name
          timeRequired {
            minutes
            hours
          }
        }
        dataTags
      }
    }
    tracks(
      orderBy: FEED_ORDER_ASC
      condition: { hideFromSearch: false }
      filter: {
        or: [
          { isBounds: { equalTo: false } }
          { bounds: { contains: $location } }
        ]
        feedOrder: { isNull: false }
      }
    ) {
      totalCount
      nodes {
        partnerTrue: userTracks(
          first: 4
          orderBy: UPDATED_BY_ASC
          condition: { isPartner: true }
        ) {
          totalCount
          nodes {
            id
            user {
              displayName
              profilePicture
            }
          }
        }
        owner {
          id
          profilePicture
          displayName
        }
        ownerId
        userTracks(
          condition: { isPartner: false }
          orderBy: UPDATED_AT_DESC
          first: 4
          filter: { joinedAt: { isNull: false } }
        ) {
          totalCount
          nodes {
            id
            user {
              displayName
              profilePicture
            }
          }
        }
        id
        name
        localeStrings {
          name
          description
          richDescription
        }

        photo
        dataTags
        feedOrder
      }
    }
  }
`;

export const GET_SpacificTrackOrder = gql`
  query getSpacificTrackOrder($trackId: UUID!) {
    track(id: $trackId) {
      dataTags
      feedOrder
    }
  }
`;

export const CURRENT_USER_NEIGHBORHOOD = gql`
  query getUserNeighborhood {
    getCurrentUser {
      id
      userSetting {
        id
        user
        {
          userLocations
          {
            nodes
            {
              id
            }
          }
        }
        neighbourhood
        location {
          x
          y
        }
      }
    }
  }
`;
