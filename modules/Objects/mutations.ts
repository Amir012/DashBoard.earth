import { gql } from '@apollo/client';

export const CreateObject = gql`
  mutation CreateObject($name: String, $data: JSON, $typeId: UUID!, $trackId: UUID!) {
    createObject(
      input: { object: { name: $name, typeId: $typeId, data: $data, trackId: $trackId } }
    ) {
      object {
        id
        name
        typeId
      }
    }
  }
`;

export const AddAttributes = gql`
  mutation addObjectAttrbute(
    $text: String
    $objectId: UUID!
    $valueId: UUID
    $attrId: UUID!
    $image: JSON
    $description: String
  ) {
    createObjectAttribute(
      input: {
        objectAttribute: {
          text: $text
          objectId: $objectId
          valueId: $valueId
          objectTypeAttributeId: $attrId
          image: $image
          description: $description
        }
      }
    ) {
      objectAttribute {
        id
        text
        objectId
      }
    }
  }
`;

export const AddNotifications = gql`
  mutation createUserDevice($token: String, $deviceId: String, $userId: UUID!) {
    createUserDevice(
      input: { userDevice: { type: 1, pushToken: $token, deviceId: $deviceId, userId: $userId } }
    ) {
      userDevice {
        pushToken
        userId
        deviceId
      }
    }
  }
`;

export const UpdateObjectPicture = gql`
  mutation updateObjectPhoto($objectId: UUID!, $objectPicture: Upload!) {
    updateObject(input: { patch: { photoUpload: $objectPicture }, id: $objectId }) {
      clientMutationId
      object {
        photo
      }
    }
  }
`;

export const UPDATE_USER_ACTION_OBJECT = gql`
  mutation UpdateUserActionObject($userActionId: UUID!, $objectId: UUID) {
    updateUserAction(input: { id: $userActionId, patch: { objectId: $objectId } }) {
      userAction {
        id
        verifiedDate
        objectId
        complete
      }
    }
  }
`;
