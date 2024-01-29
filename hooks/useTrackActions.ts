import { useLazyQuery } from "@apollo/client";
import { GET_USER_JOINED_AND_COMPOST_TRACK } from "modules/Program";
import { GET_TRACK_ACTIONS, GET_USER_ACTIONS } from "modules/Actions";
import { useEffect, useState } from "react";
import { useRecoilValue } from "recoil";
import { LoggedInUserId } from "services/state";

const useTrackActions = () => {
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const [isLoading, setIsLoading] = useState(false);
  const [mvpTrackExists, setMVPTrackExists] = useState(false);
  const [mvpTrackData, setMVPTrackData] = useState<any>();
  const [eWasteUserActionExist, setEWasteUserActionExist] = useState(false);
  const [eWasteUserAction, setEWasteUserAction] = useState();
  const [mvpUserActionExist, setMVPUserActionExist] = useState(false);
  const [mvpCompostAction, setMVPCompostAction] = useState();
  const [ewasteAction, setEWasteAction] = useState();

  const [
    getCompostTrack,
    { data: compostTrack, loading: compostTrackLoading },
  ] = useLazyQuery(GET_USER_JOINED_AND_COMPOST_TRACK, {
    fetchPolicy: "no-cache",
  });

  const [getUserActions, { data: userActions, loading: useActionsLoading }] =
    useLazyQuery(GET_USER_ACTIONS, {
      fetchPolicy: "no-cache",
    });

  const [
    getTrackActions,
    { data: trackActions, loading: trackActionsLoading },
  ] = useLazyQuery(GET_TRACK_ACTIONS, {
    fetchPolicy: "no-cache",
  });

  useEffect(() => {
    setIsLoading(
      compostTrackLoading || useActionsLoading || trackActionsLoading
    );
  }, [compostTrackLoading, useActionsLoading, trackActionsLoading]);

  const loadUserActions = async (trackId: String, userId: String) => {
    if (userId) {
      getUserActions({ variables: { userId, trackId } });
    }
  };

  useEffect(() => {
    setMVPTrackExists(false);
    if (compostTrack?.tracks?.nodes?.length > 0) {
      setMVPTrackData(compostTrack);
      const mvpTrackId = compostTrack?.tracks?.nodes[0]?.id;
      const idExist = compostTrack?.userTracks?.nodes.find(
        (item: any) => mvpTrackId === item?.trackId
      );
      if (idExist) {
        setMVPTrackExists(true);
      }
    }
  }, [compostTrack]);

  useEffect(() => {
    if (loggedInUserId && compostTrack?.tracks?.nodes?.length > 0) {
      const mvpTrackId = compostTrack?.tracks?.nodes[0]?.id;
      if (mvpTrackExists) {
        loadUserActions(mvpTrackId, loggedInUserId);
        getTrackActions({ variables: { trackId: mvpTrackId } });
      }
    }
  }, [loggedInUserId, compostTrack]);

  useEffect(() => {
    setEWasteUserActionExist(false);
    setMVPUserActionExist(false);
    setEWasteUserAction(undefined);
    if (userActions?.userActions?.nodes?.length > 0) {
      const eWasteAction = userActions?.userActions?.nodes?.find((item: any) =>
        item?.track?.dataTags?.includes("E-waste MVP")
      );
      if (eWasteAction) {
        setEWasteUserAction(eWasteAction);
        setEWasteUserActionExist(true);
      }
      const compostAction = userActions?.userActions?.nodes?.find((item: any) =>
        item?.track?.dataTags?.includes("compost-mvp")
      );
      if (compostAction) {
        setMVPUserActionExist(true);
      }
    }
  }, [userActions]);

  useEffect(() => {
    if (trackActions?.track?.trackActions?.nodes?.length > 0) {
      const compostAction = trackActions?.track?.trackActions?.nodes?.find(
        (item: any) => item?.dataTags?.includes("compost-mvp")
      );
      if (compostAction) {
        setMVPCompostAction(compostAction);
      }
      const eWasteAction = trackActions?.track?.trackActions?.nodes?.find(
        (item: any) => item?.dataTags?.includes("E-waste MVP")
      );
      if (eWasteAction) {
        setEWasteAction(eWasteAction);
      }
    }
  }, [trackActions]);

  const loadMVPCompostTrack = (userId: String) => {
    getCompostTrack({
      variables: {
        userId: userId,
        datatag: ["compost-mvp"],
      },
    });
  };

  return {
    isLoading,
    mvpTrackExists,
    mvpTrackData,
    eWasteUserActionExist,
    eWasteUserAction,
    mvpUserActionExist,
    mvpCompostAction,
    ewasteAction,
    loadMVPCompostTrack,
  };
};

export default useTrackActions;
