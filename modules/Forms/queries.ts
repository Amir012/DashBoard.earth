import { gql } from '@apollo/client';

export const GET_FORM_LENGTH = gql`
  query form($formId: UUID!, $userId: UUID) {
    userForms(condition: { complete: false, formId: $formId, userId: $userId }) {
      totalCount
      nodes {
        id
        formId
        userAnswers {
          nodes {
            data
            questionId
            questionValueId
            id
          }
        }
      }
    }
  }
`;

export const GET_FORMS_ANSWERS = gql`
  query formAnswers {
    userForms(condition: { complete: true }) {
      totalCount
      nodes {
        user {
          displayName
        }
        updatedAt
        owner {
          displayName
        }
        id
        formId
        form {
          name
        }
        userAnswers {
          nodes {
            text
            question {
              name
              questionPrompt
            }
          }
        }
      }
    }
  }
`;
