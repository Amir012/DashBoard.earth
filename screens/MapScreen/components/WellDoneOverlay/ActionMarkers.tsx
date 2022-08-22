import React, { useState, useEffect } from 'react';

import { useNavigation } from '@react-navigation/native';
import ActionMarker from 'screens/MapScreen/components/ActionMarker';
import { UserAction } from 'modules/Actions';
import moment from 'moment';
import { boundingBox } from '../../constants';
import { randomPoint } from '../../helpers';

interface Props {}

interface Marker {
  id: string;
  location: any;
  userData: any;
  action: any;
  userId: any;
}

// This is temporary. Hunt down & destroy any code injecting "markers"
const transformMarkerToUserAction = (marker: Marker): UserAction => {
  return {
    id: marker?.id,
    verifiedDate: moment().format(),
    location: marker?.location,
    user: { id: marker?.userId, userProfile: marker?.userData },
    action: marker?.action,
    userActionReactions: { totalCount: 0 },
    myReactions: { totalCount: 0 },
  };
};
// TODO: refactor it.
const ActionMarkers: React.FC<Props> = () => {
  const navigation = useNavigation();
  const [markers, setMarkers] = useState<Array<Marker>>(_sessionMarkers);

  useEffect(() => {
    _setMarkers = setMarkers;
    return () => {
      _setMarkers = noop;
    };
  }, []);

  const handleMarkerPress = (userAction: UserAction) => {
    navigation.navigate('MapModal', { userAction, currentUserId: markers[0]?.userId });
  };

  return markers.map((marker) => {
    const userAction = transformMarkerToUserAction(marker);
    return <ActionMarker userAction={userAction} key={userAction.id} onPress={handleMarkerPress} />;
  });
};

const noop = () => {};

let _setMarkers = noop;
let _sessionMarkers: Array<Marker> = [];

// @ts-ignore
ActionMarkers.addMarker = (marker: Marker) => {
  const { minLongitude, minLatitude, maxLongitude, maxLatitude } = boundingBox;
  const geoPoint = randomPoint(minLongitude, minLatitude, maxLongitude, maxLatitude);
  marker.location = !marker?.location?.latitude
    ? {
        y: geoPoint.y,
        x: geoPoint.x,
      }
    : {
        y: marker?.location?.latitude,
        x: marker?.location?.longitude,
      };

  _sessionMarkers = [
    // @ts-ignore
    ..._sessionMarkers,
    marker,
  ];

  // @ts-ignore
  _setMarkers(_sessionMarkers);
};

// @ts-ignore
ActionMarkers.getLastMarker = () => {
  return _sessionMarkers[_sessionMarkers.length - 1];
};

// @ts-ignore
ActionMarkers.getCountOfMarkers = () => {
  return _sessionMarkers.length;
};

export default ActionMarkers;
