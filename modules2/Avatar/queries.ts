import { gql } from "@apollo/client";

export const GET_USER_PROGRESS_DETAIL = gql`
  query GetUserProgressDetail {
    getUserProgressDetail {
      description
      displayName
      sproutCount
      socialProof {
        detail
        profilePicture
        userName
      }
      progressImage
      progressPercentage
      streakCount
    }
  }
`;

export const GET_PROGRESS_IMAGE = gql`
  query GetUserProgressImage {
    getUserProgressDetail {
      progressImage
    }
  }
`;
