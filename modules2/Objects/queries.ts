import { gql } from "@apollo/client";

export const GET_USER_ACTION_COUNT = gql`
  query GetUserActionCount {
    getUserActionCount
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
