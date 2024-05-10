import { gql } from "@apollo/client";

export const GET_FORM_LENGTH = gql`
  query GetFormLength($formId: UUID!, $userId: UUID) {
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
  query GetFormAnswers($userId: UUID!) {
    memberships(condition: { isApproved: true, actorId: $userId }) {
      totalCount
      nodes {
        entity {
          actionsByOwnerId {
            totalCount
            nodes {
              localeStrings {
                name
              }
              name
              owner {
                displayName
              }
              id
              userActions(
                condition: { complete: true }
                orderBy: UPDATED_AT_DESC
              ) {
                totalCount
                nodes {
                  id
                  action {
                    name
                  }
                  verified
                  complete
                  rejected
                  updatedAt
                  userActionItems {
                    totalCount
                    nodes {
                      actionItem {
                        name
                        itemType {
                          name
                        }
                      }
                      image
                      complete
                      location {
                        geojson
                        x
                        y
                      }
                      userForms(
                        condition: { complete: true }
                        orderBy: UPDATED_AT_DESC
                      ) {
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
                            formQuestions(orderBy: QUESTION_ORDER_ASC) {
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
        }
      }
    }
  }
`;
