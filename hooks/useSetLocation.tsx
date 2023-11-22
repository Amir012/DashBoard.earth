import React, { useEffect } from "react";
import {
  useQuery,
} from "@apollo/client";
import {
  GET_USER_LOCATION,
} from "modules/Program";
import { useRecoilValue, useSetRecoilState } from "recoil";
import {
  LoggedInUserId,
  UserSavedBounds,
  UserSavedLocation,
} from "services/state";

const useSetLocation = () => {
  const setLocation = useSetRecoilState(UserSavedLocation);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const setLocationForBounds = useSetRecoilState(UserSavedBounds);

  const { data: locationData, loading: locationLoading } = useQuery(
    GET_USER_LOCATION,
    {
      variables: { userId: loggedInUserId },
      fetchPolicy: "no-cache",
    }
  );

  useEffect(() => {
    if (!locationLoading && locationData) {
      const location = {
        type: "Point",
        coordinates: [
          locationData?.userSettings?.nodes[0]?.location?.geojson
            ?.coordinates[0],
          locationData?.userSettings?.nodes[0]?.location?.geojson
            ?.coordinates[1],
        ],
      };
      setLocation(location);
      if (locationData?.userSettings?.nodes[0]?.bounds) {
        setLocationForBounds(locationData?.userSettings?.nodes[0]?.bounds);
      }
    }
  }, [locationData, locationLoading]);
};

export default useSetLocation;
