import { gql } from "@apollo/client";

export const REGISTER = gql`
  mutation Register($email: String!, $password: String!) {
    register(input: { email: $email, password: $password }) {
      apiToken {
        accessToken
        userId
      }
    }
  }
`;

export const UPDATE_USER_PROFILE_DATA = gql`
  mutation UserSettings(
    $userSettingId: UUID!
    $userId: UUID!
    $lastName: String!
    $firstName: String!
    $zip: Int!
    $location: GeoJSON
  ) {
    updateUserSetting(
      input: {
        id: $userSettingId
        patch: {
          userId: $userId
          firstName: $firstName
          lastName: $lastName
          zip: $zip
          location: $location
        }
      }
    ) {
      userSetting {
        lastName
        firstName
        zip
        user {
          displayName
        }
        location {
          x
          y
        }
      }
      user {
        displayName
      }
    }
  }
`;

export const LOGIN = gql`
  mutation Login($email: String!, $password: String!) {
    login(input: { email: $email, password: $password }) {
      apiToken {
        accessToken
        userId
      }
    }
  }
`;

export const SOCIAL_LOGIN_NEW = gql`
  mutation loginSocialNew(
    $email: String!
    $socialType: Socialtype!
    $socialid: String!
  ) {
    socialSignon(
      input: {
        email: $email
        socialtype: $socialType
        socialid: $socialid
        rememberMe: true
      }
    ) {
      result {
        isNewUser
        apitoken {
          accessToken
          userId
        }
      }
    }
  }
`;

export const SOCIAL_LOGIN = gql`
  mutation loginSocialNew(
    $email: String!
    $socialType: Socialtype!
    $socialid: String!
  ) {
    loginSocial(
      input: { email: $email, socialtype: $socialType, socialid: $socialid }
    ) {
      clientMutationId
      apiToken {
        accessToken
        userId
      }
    }
  }
`;

export const SOCIAL_REGISTER = gql`
  mutation RegisterSocial(
    $email: String!
    $socialid: String!
    $socialtype: Socialtype!
  ) {
    registerSocial(
      input: { email: $email, socialid: $socialid, socialtype: $socialtype }
    ) {
      apiToken {
        accessToken
        userId
      }
    }
  }
`;

export const UPDATE_USER = gql`
  mutation UpdateUser($displayName: String!, $userId: UUID!) {
    updateUser(input: { patch: { displayName: $displayName }, id: $userId }) {
      clientMutationId
    }
  }
`;

export const CREATE_USER_SETTINGS_AND_PROFILE = gql`
  mutation CreateUserSettings(
    $userId: UUID!
    $displayName: String!
    $firstName: String!
    $lastName: String!
    $location: GeoJSON
    $typeId: UUID!
  ) {
    createUserSetting(
      input: {
        userSetting: {
          location: $location
          firstName: $firstName
          lastName: $lastName
          userId: $userId
        }
      }
    ) {
      clientMutationId
      userSetting {
        id
        user {
          userLocations {
            nodes {
              location {
                coords {
                  x
                  y
                }
              }
            }
          }
        }
      }
    }
    createUserLocation(
      input: {
        userLocation: { userId: $userId, coords: $location, typeId: $typeId }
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
    createUserProfile(input: { userProfile: { userId: $userId } }) {
      clientMutationId
    }
    updateUser(input: { patch: { displayName: $displayName }, id: $userId }) {
      clientMutationId
    }
  }
`;

export const FORGOT_PASWORD = gql`
  mutation forgotPasswordMutation($email: String!) {
    forgotPassword(input: { email: $email }) {
      clientMutationId
    }
  }
`;
export const SEND_EMAIL_VERIFICATION = gql`
  mutation sendVerificationEmailMutation($email: String!) {
    sendVerificationEmail(input: { email: $email }) {
      boolean
    }
  }
`;

export const USER_PROFILE_PICTURE = gql`
  mutation updateUserProfilePicture($userId: UUID!, $profilePicture: Upload!) {
    updateUser(
      input: { patch: { profilePictureUpload: $profilePicture }, id: $userId }
    ) {
      clientMutationId
      user {
        profilePicture
      }
    }
  }
`;

export const DELETE_USER = gql`
  mutation DeleteUser($userId: UUID!) {
    deleteUser(input: { id: $userId }) {
      user {
        displayName
      }
    }
  }
`;
