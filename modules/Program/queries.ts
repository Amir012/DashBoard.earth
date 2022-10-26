import { gql } from '@apollo/client';

export const GET_USER_PROGRAM_TRACKS = gql`
  query getUserTracks($trackId: UUID!) {
    userTracks(condition: { trackId: $trackId }) {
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

export const GET_PROGRAM_TRACK_MEMBERS = gql`
  query GetProgramTrackMembers($trackId: UUID!) {
    tracks(condition: { id: $trackId }) {
      nodes {
        userTracks(orderBy: CREATED_AT_DESC) {
          totalCount
          nodes {
            user {
              displayName
              profilePicture
            }
          }
        }
      }
    }
  }
`;

export const GET_USER_MEMBERSHIP = gql`
  query getUserMemberships($id: UUID!) {
    user(id: $id) {
      membershipsByActorId {
        nodes {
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

export const GET_PROGRAM_TRACKS = gql`
  query programTracks($userId: UUID!, $location: GeoJSON) {
    userTracks(condition: { userId: $userId }) {
      nodes {
        trackId
        track {
          id
          localeStrings {
            name
          }
          owner {
            displayName
          }
        }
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
    TrackWithoutFilter: tracks(
      filter: { feedOrder: { isNull: false } }
      orderBy: FEED_ORDER_ASC
    ) {
      totalCount
      nodes {
        groupsByTrackGroupTrackIdAndGroupId(
          filter: { bounds: { contains: $location } }
        ) {
          nodes {
            name
            usersByGroupMemberEntityIdAndActorId {
              totalCount
              nodes {
                userActions(
                  orderBy: UPDATED_AT_ASC
                  condition: { complete: true }
                  filter: {
                    verified: { notEqualTo: true }
                    or: { rejected: { notEqualTo: true } }
                  }
                ) {
                  nodes {
                    track {
                      localeStrings {
                        name
                      }
                      id
                    }
                    id
                    verified
                    rejected
                    action {
                      id
                      localeStrings {
                        title
                      }
                    }
                    userActionItems(condition: { complete: true }) {
                      totalCount
                      nodes {
                        id
                        actionItem {
                          selfVerifiable
                        }
                      }
                    }
                  }
                }
              }
            }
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
                  displayName
                  profilePicture
                }
              }
            }
          }
        }
        ownerId
        feedOrder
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
        id
        localeStrings {
          name
          description
          richDescription
        }
        id
        feedOrder
        owner {
          displayName
        }
        photo
        userTracks {
          totalCount
        }
      }
    }
    tracks(
      filter: { bounds: { contains: $location }, feedOrder: { isNull: false } }
      orderBy: FEED_ORDER_ASC
    ) {
      totalCount
      nodes {
        groupsByTrackGroupTrackIdAndGroupId(
          filter: { bounds: { contains: $location } }
        ) {
          nodes {
            name
            usersByGroupMemberEntityIdAndActorId {
              totalCount
              nodes {
                userActions(
                  orderBy: UPDATED_AT_ASC
                  condition: { complete: true }
                  filter: {
                    verified: { notEqualTo: true }
                    or: { rejected: { notEqualTo: true } }
                  }
                ) {
                  nodes {
                    track {
                      localeStrings {
                        name
                      }
                      id
                    }
                    id
                    verified
                    rejected
                    action {
                      id
                      localeStrings {
                        title
                      }
                    }
                    userActionItems(condition: { complete: true }) {
                      totalCount
                      nodes {
                        id
                        actionItem {
                          selfVerifiable
                        }
                      }
                    }
                  }
                }
              }
            }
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
                  displayName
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
        localeStrings {
          name
          description
          richDescription
        }
        id
        feedOrder
        owner {
          displayName
        }
        photo
        userTracks {
          totalCount
        }
      }
    }
  }
`;

export const GET_PROGRAM_DISCOVERY_TRACKS = gql`
  query programDiscoveryTrack($userId: UUID!, $location: GeoJSON) {
    user(id: $userId) {
      userTracks {
        nodes {
          trackId
        }
      }
    }
    tracks(filter: { feedOrder: { isNull: false } }, orderBy: FEED_ORDER_ASC) {
      totalCount
      nodes {
        groupsByTrackGroupTrackIdAndGroupId(
          filter: { bounds: { contains: $location } }
        ) {
          nodes {
            usersByGroupMemberEntityIdAndActorId {
              totalCount
              nodes {
                displayName
                userActions(
                  orderBy: UPDATED_AT_ASC
                  condition: { complete: true }
                  filter: {
                    verified: { notEqualTo: true }
                    or: { rejected: { notEqualTo: true } }
                  }
                ) {
                  nodes {
                    track {
                      localeStrings {
                        name
                      }
                      name
                      id
                    }
                    createdAt
                    id
                    verified
                    rejected
                    action {
                      id
                      owner {
                        organizationProfileByOrganizationId {
                          localeStrings {
                            name
                          }
                        }
                      }
                      localeStrings {
                        title
                        discoveryDescription
                        notificationText
                      }
                      photo
                    }
                    user {
                      profilePicture
                      displayName
                    }
                    userActionItems(condition: { complete: true }) {
                      totalCount
                      nodes {
                        rejected
                        createdAt
                        id
                        userForms {
                          nodes {
                            userAnswers {
                              nodes {
                                question {
                                  name
                                }
                                questionId
                                numeric
                                text
                              }
                            }
                            form {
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
                          profilePicture
                          displayName
                        }
                        actionItem {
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
                          localeStrings {
                            title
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
            groupMembershipsByEntityId(
              condition: { isOwner: true, actorId: $userId }
            ) {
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
                  displayName
                  profilePicture
                }
              }
            }
          }
        }
        objects(condition: { ownerId: $userId }) {
          totalCount
          nodes {
            id
            track {
              name
            }
            createdAt
            type {
              name
              tracks {
                nodes {
                  trackActions {
                    nodes {
                      trackOrder
                      action {
                        id
                        title
                        recurringInterval {
                          days
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
        icon
        dataTags
        name
        ownerId
        id
        isPrivate
        description
        photo
        localeStrings {
          name
          description
          richDescription
        }
        id
        feedOrder
        owner {
          displayName
        }
        photo
        userActions(condition: { userId: $userId, complete: true }) {
          nodes {
            complete
            objectId
            action {
              id
            }
          }
        }
        userTracks {
          totalCount
        }
        trackActions(orderBy: TRACK_ORDER_ASC) {
          totalCount
          nodes {
            action {
              localeStrings {
                discoveryDescription
                discoveryHeader
                title
                callToAction
              }
              tags
              title
              callToAction
              url
              discoveryDescription
              discoveryHeader
              dataTags
              url
              endDate
              startDate
              id
              photo
              timeRequired {
                minutes
                hours
              }
              allUserActions: userActions(
                orderBy: UPDATED_AT_DESC
                condition: { verified: true }
              ) {
                totalCount
                nodes {
                  user {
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
                condition: { userId: $userId }
                orderBy: UPDATED_AT_DESC
                first: 10
              ) {
                totalCount
                nodes {
                  user {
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
                actor {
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
        }
      }
    }
  }
`;

export const GET_PROGRAM_ACTION_IN_PROGRESS = gql`
  query getActionsInProgress($groupId: UUID!, $trackId: UUID!) {
    group(id: $groupId) {
      name
      usersByGroupMemberEntityIdAndActorId(orderBy: UPDATED_AT_DESC) {
        totalCount
        nodes {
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
      usersByGroupMemberEntityIdAndActorId {
        totalCount
        nodes {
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
                owner {
                  organizationProfileByOrganizationId {
                    localeStrings {
                      name
                    }
                  }
                }
                localeStrings {
                  title
                  discoveryDescription
                  notificationText
                }
                photo
              }
              user {
                profilePicture
                displayName
              }
              userActionItems(condition: { complete: true }) {
                nodes {
                  rejected
                  createdAt
                  id
                  userForms {
                    nodes {
                      userAnswers {
                        nodes {
                          question{
                            localeStrings{
                              label
                              name
                            }
                            name
                          }
                          questionId
                          numeric
                          text
                        }
                      }
                      form {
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
                    profilePicture
                    displayName
                  }
                  actionItem {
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
                    localeStrings {
                      title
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
          title
          userActions(condition: { complete: true, trackId: $trackId }) {
            totalCount
          }
          impactsByActionImpactActionIdAndImpactId {
            nodes {
              impactUnitValue
              description
              name
              id
              dataTags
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
              actor {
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
      dataTags
      name
      id
      owner {
        displayName
      }
      isPrivate
      description
      photo
      trackActions(orderBy: TRACK_ORDER_ASC) {
        nodes {
          action {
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
            photo
            title
            allUserActions: userActions(
              orderBy: UPDATED_AT_DESC
              condition: { verified: true }
            ) {
              totalCount
              nodes {
                user {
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
              orderBy: UPDATED_AT_DESC
              condition: { userId: $userId }
            ) {
              totalCount
              nodes {
                user {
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

            timeRequired {
              minutes
              hours
            }
            callToAction
          }
        }
      }
    }
    userTracks(condition: { userId: $userId }) {
      nodes {
        track {
          id
          localeStrings {
            name
          }
          owner {
            displayName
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
          impactsByActionImpactActionIdAndImpactId(
            filter: { dataTags: { contains: "order-1" } }
          ) {
            nodes {
              description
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

export const GET_SINGLE_ACTION_NAME = gql`
  query getActionName($actionId: UUID!) {
    action(id: $actionId) {
      title
    }
  }
`;
