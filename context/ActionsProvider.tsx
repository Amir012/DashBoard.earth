import { useLazyQuery, useQuery } from "@apollo/client";
import React, { PropsWithChildren, useEffect } from "react";
import { useState } from "react";
import { useRecoilValue, useSetRecoilState } from "recoil";
import { analyticsService } from "services/analytics";
import {
  LoggedInUserId,
  LoggedInUserEmail,
  UserSavedLocationWithBound,
  ObjectTypeData,
} from "services/state";
import {
  FILTERD_TRACKS_ACTION_LIST,
  GET_All_Track_and_Action,
} from "modules/Program";
import moment from "moment";
import { GET_OBJECT_TYPES } from "modules/Actions";

const ActionsContext = React.createContext({
  updateDataTags: (dataTags: any) => {},
  tracksList: Array<any>(),
  actionList: Array<any>(),
  dataTagsList: Array<any>(),
  isLoading: false,
});

const ActionsProvider: React.FC<PropsWithChildren> = ({ children }) => {
  const [dataTagsList, setDataTagsList] = useState<string[]>([]);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const loggedInUserEmail = useRecoilValue(LoggedInUserEmail);
  const userSavedLocationWithBound = useRecoilValue<any>(
    UserSavedLocationWithBound
  );
  const setObjectTypeData = useSetRecoilState(ObjectTypeData);
  const [tracksList, setTracksList] = useState<any[]>([]);
  const [actionList, setActionList] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
    console.log(ObjectTypeData)
  const [
    getTracksAndActionsByDataTags,
    { data: trackActionByDatatags, loading: trackActionByDatatagsLoading },
  ] = useLazyQuery(FILTERD_TRACKS_ACTION_LIST, {
    fetchPolicy: "network-only",
  });
  const { data: objectTypeData, loading: objectTypeLoading } = useQuery(
    GET_OBJECT_TYPES,
    {
      fetchPolicy: "network-only",
    }
  );
  const [
    getTracksAndActionsWithoutDataTags,
    {
      data: tracksActionsWithoutDatatags,
      loading: tracksActionsWithoutDatatagsLoading,
    },
  ] = useLazyQuery(GET_All_Track_and_Action, {
    fetchPolicy: "network-only",
  });
  useEffect(() => {
    if (objectTypeData && !objectTypeLoading) {
      var objectData = objectTypeData?.objectTypes?.nodes;
      setObjectTypeData(objectData);
    }
  }, [objectTypeData, objectTypeLoading]);
  useEffect(() => {
    setIsLoading(
      trackActionByDatatagsLoading || tracksActionsWithoutDatatagsLoading
    );
  }, [trackActionByDatatagsLoading, tracksActionsWithoutDatatagsLoading]);
  useEffect(() => {
    if (
      dataTagsList?.length === 0 &&
      !tracksActionsWithoutDatatagsLoading &&
      tracksActionsWithoutDatatags
    ) {
      setTracksList(tracksActionsWithoutDatatags?.tracks?.nodes);
      getEventResult(tracksActionsWithoutDatatags?.trackActions?.nodes);
    } else if (
      dataTagsList != null &&
      trackActionByDatatags?.trackActions?.nodes
    ) {
      getEventResult(trackActionByDatatags?.trackActions?.nodes);
      setTracksList(trackActionByDatatags?.tracks?.nodes);
    }
  }, [
    tracksActionsWithoutDatatags,
    tracksActionsWithoutDatatagsLoading,
    trackActionByDatatags,
    trackActionByDatatagsLoading,
  ]);

  const getEventResult = (trackActions: any) => {
    let eventArray: any = [];
    let actionsArray: any = [];
    if (trackActions?.length > 0) {
      trackActions.map((item: any) => {
        if (item?.action?.dataTags?.length > 0) {
          const itemValue = item?.action?.dataTags?.find(
            (dataTag: any) => dataTag === "event-action"
          );
          if (itemValue) {
            const currentDate = moment(new Date()).format("YYYY/MM/DD");
            const endDateEvent = moment(
              item?.action?.endDate,
              "YYYY/MM/DD"
            ).format("YYYY/MM/DD");
            if (currentDate <= endDateEvent) {
              eventArray.push({ ...item, tag: "event" });
            } else {
              actionsArray.push({ ...item, tag: "action" });
            }
          } else {
            actionsArray.push({ ...item });
          }
        } else {
          actionsArray.push({ ...item });
        }
      });
      setActionList([...eventArray, ...actionsArray]);
    } else {
      setActionList(trackActions);
    }
  };

  const getAllTracks = () => {
    getTracksAndActionsWithoutDataTags({
        variables: {
            userId: loggedInUserId,
            location: {
            type: "Point",
            coordinates: userSavedLocationWithBound?.userSettings?.nodes[0]
                ?.location?.geojson?.coordinates || [0, 0],
            },
        },
    });
  };

  const getTracksAndActions = (dataTags: any) => {
    getTracksAndActionsByDataTags({
        variables: {
            datatags: dataTags,
            userId: loggedInUserId,
            location: {
            type: "Point",
            coordinates: userSavedLocationWithBound?.userSettings?.nodes[0]
                ?.location?.geojson?.coordinates || [0, 0],
            },
        },
    });
  };

  const updateDataTags = (selectedDatatag?: string) => {
    let updatedValues = Array<string>();
    if (selectedDatatag) {
      updatedValues = [selectedDatatag];
      updatedValues = updatedValues.filter(
        (item) => dataTagsList.indexOf(item) === -1
      );
      analyticsService.track({
        event: "filter_pressed_home_screen",
        eventProperties: {
          filter_name: selectedDatatag,
          filter_screen: "action_tab",
        },
        userId: loggedInUserId,
      });
    }
   
    analyticsService.setMixpanelUserProfile({
      filter_name: selectedDatatag,
      filter_screen: "action_tab",
    });
    analyticsService.setCioUserProfile(loggedInUserId, {
      filter_name: selectedDatatag,
      filter_screen: "action_tab",
      email: loggedInUserEmail,
    });
    if (updatedValues?.length === 0) {
      getAllTracks();
    } else {
      getTracksAndActions(updatedValues);
    }
    setDataTagsList(updatedValues);
  };

  return (
    <ActionsContext.Provider
      value={{
        updateDataTags,
        dataTagsList,
        tracksList,
        actionList,
        isLoading,
      }}
    >
      {children}
    </ActionsContext.Provider>
  );
};

const useActions = () => React.useContext(ActionsContext);

export { ActionsProvider, useActions };