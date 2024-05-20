import { gql } from "@apollo/client";

export const GET_USER_PROGRESS_DETAIL = gql`
  query GetUserProgressDetail {
    getUserProgressDetail {
      description
      name
      sproutCount
      socialProof {
        detail
        profilePicture
        userName
      }
      sproutCount
      progressImage
      progressPercentage
      streakCount
    }
  }
`;
