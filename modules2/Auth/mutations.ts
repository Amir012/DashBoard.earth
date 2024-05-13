import { gql } from "@apollo/client";

export const FORGOT_PASSWORD = gql`
  mutation forgotPasswordMutation($email: String!) {
    forgotPassword(email: $email)
  }
`;

export const CREATE_NEW_BACKEND_USER = gql`
  mutation CreateNewBackendUser(
    $displayName: String!
    $userId: String!
    $userSettingId: String!
    $lastName: String!
    $firstName: String!
    $zip: Int!
  ) {
    createUpdateUserDetails(
      userInput: { id: $userId, displayName: $displayName }
      userSettingInput: {
        id: $userSettingId
        userId: $userId
        firstName: $firstName
        lastName: $lastName
        zip: $zip
      }
    ) {
      id
      username
      displayName
      profilePicture
      searchTsv
      type
      createdAt
      updatedAt
      dataTags
      isAnonymousUser
      createdAt
      updatedAt
      userSetting {
        zip
      }
    }
  }
`;
