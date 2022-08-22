import React, { memo } from 'react';
import { Marker } from 'react-native-maps';
import UserPick from 'components/UserPick';
import { UserAction } from 'modules/Actions';

interface Props {
  onPress: (data: UserAction) => void;
  onLayout?: () => any;
  userAction: UserAction;
}
const ActionMarker: React.FC<Props> = ({ onPress, onLayout, userAction }) => {
  const userData = userAction.user;

  const handleMarkerPress = () => {
    onPress(userAction);
  };

  return (
    <>
      {userAction?.location ? (
        <Marker
          tracksViewChanges={userAction?.location ? false : true}
          onLayout={onLayout}
          coordinate={{
            latitude: userAction?.location?.y,
            longitude: userAction?.location?.x,
          }}
          onPress={handleMarkerPress}
        >
          <UserPick profilePicture={userData?.profilePicture} displayName={userData?.displayName} />
        </Marker>
      ) : null}
    </>
  );
};

export default memo(ActionMarker);
