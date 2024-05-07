import { gql } from "@apollo/client";

export const COMPLETE_ACTION = gql`
  mutation completeUserActions($userId: UUID!, $userActionId: UUID!) {
    updateUserAction(input: { id: $userActionId, patch: { complete: true } }) {
      clientMutationId
      userAction {
        id
        verifiedDate
        objectId
        object {
          userActions {
            nodes {
              userActionItems {
                nodes {
                  numeric
                }
              }
            }
          }
        }
        complete
        location {
          x
          y
        }
        action {
          id
          photo
          activityFeedText
          location {
            x
            y
          }
        }
        userActionReactions {
          totalCount
        }
        myReactions: userActionReactions(condition: { reacterId: $userId }) {
          totalCount
          nodes {
            id
          }
        }
        user {
          id
          displayName
          profilePicture
          userSetting {
            zip
            location {
              x
              y
            }
          }
        }
      }
    }
  }
`;

export const COMPLETE_ACTION_WITH_DATE = gql`
  mutation completeUserActions($userActionId: UUID!, $actionCompleteDate: String) {
    updateUserAction(input: { id: $userActionId, patch: { complete: true, actionCompleteDate: $actionCompleteDate } }) {
      clientMutationId
    }
  }
`;


export const CREATE_COMPOST_USER_ACTION_WEEK = gql`
  mutation createUserActionWeek(
    $trackId: UUID!
    $actionWeeks: Int
    $userId: UUID!
    $actionId: UUID!
    $lastActionCompletionWeek: String
  ) {
    createUserActionWeek(
      input: {
        userActionWeek: {
          trackId: $trackId
          actionWeeks: $actionWeeks
          userId: $userId
          actionId: $actionId
          lastActionCompletionWeek: $lastActionCompletionWeek
        }
      }
    ) {
      userActionWeek {
        id
      }
    }
  }
`;

export const CREATE_COMPOST_USER_ACTION = gql`
mutation createUserAction(
  $trackId: String
  $userId: String
  $actionId: String
) {
  upsertUserActionAndActionItem(
    userActionInput: {
      trackId: $trackId
      userId: $userId
      actionId: $actionId
      complete: false
    }
  ) {
    id
    userId
    trackId
    actionId
    complete
    actionCompleteDate
    userActionItems {
      id
      userActionId
      actionItemId
      complete
    }
  }
}
`;
export const UPDATE_COMPOST_USER_ACTION = gql`
mutation completeUserAction(
  $userActionId: String
  $actionCompleteDate: String
  $complete: Boolean
) {
  upsertUserActionAndActionItem(
    userActionInput: {
      id: $userActionId
      actionCompleteDate: $actionCompleteDate
      complete: $complete
    }
  ) {
    id
    userId
    trackId
    actionId
    complete
    actionCompleteDate
    userActionItems {
      id
      userActionId
      actionItemId
      complete
    }
  }
}
`;
export const COMPLETE_COMPOST_USER_ACTION = gql`
mutation completeUserAction(
  $userActionId: String
  $actionCompleteDate: String
  $complete: Boolean
) {
  upsertUserActionAndActionItem(
    userActionInput: {
      id: $userActionId
      actionCompleteDate: $actionCompleteDate
      complete: $complete
    }
    isCompostMVP: true
  ) {
    id
    userId
    trackId
    actionId
    complete
    actionCompleteDate
    userActionItems {
      id
      userActionId
      actionItemId
      complete
    }
  }
}
`;

export const DELETE_SAVE_ACTION = gql`
  mutation DeleteUserSavedAction($id: UUID!) {
    deleteUserSavedAction(input: { id: $id }) {
      clientMutationId
    }
  }
`;

export const SAVE_ACTION = gql`
  mutation CreateUserSavedAction(
    $userId: UUID!
    $actionId: UUID!
    $trackId: UUID!
  ) {
    createUserSavedAction(
      input: {
        userSavedAction: {
          trackId: $trackId
          userId: $userId
          actionId: $actionId
        }
      }
    ) {
      clientMutationId
    }
  }
`;

export const CREATE_MEMBERSHIP_MUTATION = gql`
  mutation createMembershipMutation($actorId: UUID!, $entityId: UUID!) {
    createMembership(
      input: { membership: { actorId: $actorId, entityId: $entityId } }
    ) {
      membership {
        id
        createdAt
        updatedAt
        createdBy
        updatedBy
        isApproved
        isBanned
        isDisabled
        isActive
        isOwner
        isAdmin
        permissions
        granted
        actorId
        entityId
        entity {
          id
          displayName
        }
      }
    }
  }
`;
export const CREATE_USER_ACTIONS = gql`
  mutation createUserAction(
    $trackId: UUID
    $objectId: UUID
    $userId: UUID!
    $actionId: UUID!
  ) {
    createUserAction(
      input: {
        userAction: {
          trackId: $trackId
          objectId: $objectId
          userId: $userId
          actionId: $actionId
          complete: false
        }
      }
    ) {
      userAction {
        id
        verifiedDate
        objectId
        complete
      }
    }
  }
`;

export const COMPLETE_USER_ACTION_WITH_OBJECT = gql`
  mutation completeUserActionItemWithObject(
    $userActionItemId: UUID!
    $objectId: UUID!
    $image: Upload
    $DateTime: Datetime
    $location: GeoJSON
  ) {
    updateUserActionItem(
      input: {
        id: $userActionItemId
        patch: {
          objectId: $objectId
          imageUpload: $image
          datetime: $DateTime
          location: $location
          complete: true
        }
      }
    ) {
      userActionItem {
        actionItem {
          richCompletionConfirmation
        }
        id
        complete
        datetime
        image
        location {
          geojson
        }
      }
    }
  }
`;

export const COMPLETE_USER_ACTION = gql`
mutation completeUserActionItem(
  $userActionItemId: String
  $complete: Boolean
  $file: Upload
) {
  upsertUserActionAndActionItem(
    userActionItemInput: {
      id: $userActionItemId
      complete: $complete
      imageUpload: $file
    }
  ) {
    id
    actionId
    userId
    trackId
    ownerId
    complete
    rejected
    verified
    createdBy
    createdAt
    userActionItems {
      id
      actionItemId
      userActionId
      image
      data
      location
      complete
    }
  }
}
`;

export const COMPLETE_USER_ACTION_FOR_FORM = gql`
  mutation completeUserActionItem($userActionItemId: UUID!) {
    updateUserActionItem(
      input: { id: $userActionItemId, patch: { complete: true } }
    ) {
      userActionItem {
        actionItem {
          richCompletionConfirmation
        }
        id
        complete
      }
    }
  }
`;

export const COMPLETE_USER_ACTION_FOR_NUMERIC_VALUE = gql`
  mutation completeUserActionItemForNumeric(
    $userActionItemId: UUID!
    $image: Upload
    $DateTime: Datetime
    $location: GeoJSON
    $numeric: BigFloat
  ) {
    updateUserActionItem(
      input: {
        id: $userActionItemId
        patch: {
          numeric: $numeric
          imageUpload: $image
          datetime: $DateTime
          location: $location
          complete: true
        }
      }
    ) {
      userActionItem {
        actionItem {
          richCompletionConfirmation
        }
        id
        complete
        numeric
        datetime
        image
        location {
          geojson
        }
      }
    }
  }
`;

export const COMPLETE_USER_ACTION_FOR_COMPOST_WITHOUT_OBJECT = gql`
  mutation completeUserActionItemForCompostwithoutObject(
    $userActionItemId: UUID!
    $compostAmount: BigFloat
  ) {
    updateUserActionItem(
      input: {
        id: $userActionItemId
        patch: { numeric: $compostAmount, complete: true }
      }
    ) {
      userActionItem {
        actionItem {
          richCompletionConfirmation
        }
        numeric
        id
        complete
        datetime
        image
        ownerId
        location {
          geojson
        }
      }
    }
  }
`;

export const COMPLETE_USER_ACTION_FOR_COMPOST = gql`
  mutation completeUserActionItemForCompost(
    $userActionItemId: UUID!
    $compostAmount: BigFloat
    $objectId: UUID!
  ) {
    updateUserActionItem(
      input: {
        id: $userActionItemId
        patch: { objectId: $objectId, numeric: $compostAmount, complete: true }
      }
    ) {
      userActionItem {
        actionItem {
          richCompletionConfirmation
        }
        numeric
        id
        complete
        datetime
        image
        ownerId
        location {
          geojson
        }
      }
    }
  }
`;

export const UPDATE_USER_SETTINGS = gql`
  mutation createUserSettingMutation(
    $zip: Int
    $location: GeoJSON
    $userId: UUID!
    $id: UUID!
  ) {
    updateUserSetting(
      input: {
        id: $id
        patch: { zip: $zip, location: $location, userId: $userId }
      }
    ) {
      userSetting {
        id
        zip
        location {
          geojson
        }
      }
    }
  }
`;
export const UPDATE_USER_SETTINGS_NEIGHBORHOOD = gql`
mutation createUserSettingMutation($location: GeoJSON, $userId: UUID!, $id: UUID!, $neighborhood: String) {
  updateUserSetting(
    input: {id: $id, patch: {location: $location, userId: $userId, neighbourhood: $neighborhood}}
  ) {
    userSetting {
      id
      neighbourhood
      location {
        geojson
      }
    }
  }
}
`;
export const CREATE_USER_LOCATION = gql`
  mutation createUserLocation(
    $name: String!
    $location: GeoJSON
    $typeId: UUID!
    $userId: UUID!
  ) {
    createUserLocation(
      input: {
        userLocation: {
          userId: $userId
          name: $name
          coords: $location
          typeId: $typeId
        }
      }
    ) {
      userLocation {
        id
        name
        coords {
          geojson
        }
        type {
          name
        }
      }
    }
  }
`;

export const CREATE_USER_ADDRESS = gql`
  mutation createAddress(
    $county: String
    $addressLine3: String
    $city: String
    $state: String
    $addressLine1: String!
    $ownerId: UUID!
    $postCode: String
    $other: String
  ) {
    createAddress(
      input: {
        address: {
          countyProvince: $county
          addressLine3: $addressLine3
          city: $city
          state: $state
          addressLine1: $addressLine1
          ownerId: $ownerId
          postcode: $postCode
          other: $other
        }
      }
    ) {
      address {
        addressLine1
        postcode
        other
      }
    }
  }
`;

export const UPDATE_USER_ADDRESS_CITY_STATE = gql`
  mutation updateAdress(
    $county: String
    $addressLine3: String
    $city: String
    $state: String
    $addressLine1: String!
    $ownerId: UUID!
    $postCode: String
    $updateAddressId: UUID!
    $other: String
  ) {
    updateAddress(
      input: {
        patch: {
          countyProvince: $county
          addressLine3: $addressLine3
          city: $city
          state: $state
          addressLine1: $addressLine1
          ownerId: $ownerId
          postcode: $postCode
          other: $other
        }
        id: $updateAddressId
      }
    ) {
      address {
        addressLine1
        state
        postcode
        other
      }
    }
  }
`;

export const UPDATE_USER_ADDRESS = gql`
  mutation updateAdress(
    $addressLine1: String!
    $ownerId: UUID!
    $postCode: String
    $updateAddressId: UUID!
    $other: String
  ) {
    updateAddress(
      input: {
        patch: {
          addressLine1: $addressLine1
          ownerId: $ownerId
          postcode: $postCode
          other: $other
        }
        id: $updateAddressId
      }
    ) {
      address {
        addressLine1
        state
        postcode
        other
      }
    }
  }
`;

export const TREES_COMPLETE_ACTION = gql`
  mutation completeUserAction(
    $objectId: UUID!
    $userId: UUID!
    $userActionId: UUID!
  ) {
    updateUserAction(
      input: {
        id: $userActionId
        patch: { objectId: $objectId, complete: true }
      }
    ) {
      clientMutationId
      userAction {
        id
        verifiedDate
        objectId
        complete
        location {
          x
          y
        }
        action {
          id
          photo
          activityFeedText
          location {
            x
            y
          }
        }
        userActionReactions {
          totalCount
        }
        myReactions: userActionReactions(condition: { reacterId: $userId }) {
          totalCount
          nodes {
            id
          }
        }
        user {
          id
          displayName
          profilePicture
          userSetting {
            zip
            location {
              x
              y
            }
          }
        }
      }
    }
  }
`;
export const UserFormMutation = gql`
  mutation createUserFormMutation(
    $formId: UUID!
    $userActionId: UUID
    $userActionItemId: UUID
  ) {
    createUserForm(
      input: {
        userForm: {
          formId: $formId
          userActionId: $userActionId
          userActionItemId: $userActionItemId
        }
      }
    ) {
      userForm {
        id
        userId
        complete
        createdBy
        updatedBy
        createdAt
        updatedAt
        formId
        ownerId
        userActionId
        userActionItemId
        userAnswers {
          nodes {
            id
            text
            questionId
            questionValueId
          }
        }
      }
    }
  }
`;
export const updateUserAnswerMutation = gql`
  mutation updateUserAnswerMutation(
    $location: GeoJSON
    $text: String
    $numeric: BigFloat
    $data: JSON
    $checkbox: Boolean
    $complete: Boolean
    $questionValueId: UUID
    $imageUpload: Upload
    $mediaUpload: Upload
    $id: UUID!
  ) {
    updateUserAnswer(
      input: {
        id: $id
        patch: {
          location: $location
          text: $text
          numeric: $numeric
          data: $data
          checkbox: $checkbox
          complete: $complete
          questionValueId: $questionValueId
          imageUpload: $imageUpload
          mediaUpload: $mediaUpload
        }
      }
    ) {
      userAnswer {
        id
        userId
        text
        numeric
        image
        data
        createdBy
        updatedBy
        createdAt
        updatedAt
        questionId
        ownerId
        isPrivate
        checkbox
        media
        complete
        questionValueId
        formId
        userFormId
      }
    }
  }
`;
export const UPDATE_USER_SETTINGS_TIMEZONE = gql`
mutation createUserSettingMutation($timezone: String, $userId: UUID!, $id: UUID!) {
  updateUserSetting(
    input: {id: $id, patch: {timezone: $timezone, userId: $userId}}
  ) {
    userSetting {
      id
      timezone
    }
  }
}
`;

export const INCREMENT_STREAK = gql`
  mutation incrementStreak {
    incrementStreak {
      streak
      streakUpdatedAt
    }
  }
`;

export const FETCH_STREAK = gql`
  mutation fetchStreak {
    fetchStreak {
      streak
      streakUpdatedAt
    }
  }`;

