import { gql } from "@apollo/client";

export const GET_FORM_LENGTH = gql`
  query form($formId: UUID!, $userId: UUID) {
    userForms(
      condition: { complete: false, formId: $formId, userId: $userId }
    ) {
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
  query($userId: UUID!) {
    memberships(condition: { isApproved: true, actorId: $userId }) {
      totalCount
      nodes {
        entity {
          formsByOwnerId {
            totalCount
            nodes {
              action{
                name
                owner{
                  displayName
                }
              }
              name
              ownerId
              userForms(condition: { complete: true },orderBy:UPDATED_AT_DESC) {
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
                    formQuestions(orderBy:QUESTION_ORDER_ASC) {
                      nodes {
                        questionId
                        questionOrder
                      }
                    }
                  }
                  userAnswers(orderBy: UPDATED_AT_DESC) {
                    nodes {
                      text
                      question {
                        id
                        label
                        name
                        questionPrompt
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