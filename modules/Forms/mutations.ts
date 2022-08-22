import { gql } from '@apollo/client';


export const UserFormMutation = gql`
  mutation createUserFormMutation($formId: UUID!, $userActionId: UUID, $userActionItemId: UUID) {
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

export const updateUserFormMutation = gql`
  mutation CompleteuserForms($userFormId:UUID!) {
    updateUserForm(input:{id:$userFormId , patch:{complete: true} }) {
        userForm{
          id
          complete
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