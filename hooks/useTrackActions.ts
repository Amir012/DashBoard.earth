import { useLazyQuery } from "@apollo/client";
import {
  GET_COMPOST_TRACK,
  GET_TRACK_ACTIONS,
  GET_USER_ACTIONS,
} from "modules/Actions";
import { useEffect, useState } from "react";
import { useRecoilValue } from "recoil";
import { LoggedInUserId } from "services/state";

const useTrackActions = (): {
  isLoading: boolean;
  mvpTrackExists: boolean;
  mvpTrackData: any;
  eWasteUserActionExist: boolean;
  eWasteUserAction: any;
  compostUserActionExist: boolean;
  compostUserAction: any;
  compostUserActionWeek: any;
  mvpUserActionExist: boolean;
  mvpCompostAction: any;
  ewasteAction: any;
  loadMVPCompostTrack: (userId: String) => void;
} => {
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const [isLoading, setIsLoading] = useState(true);
  const [calLoading, setCalLoading] = useState(true);
  const [mvpTrackExists, setMVPTrackExists] = useState(false);
  const [mvpTrackData, setMVPTrackData] = useState<any>();
  const [eWasteUserActionExist, setEWasteUserActionExist] = useState(false);
  const [eWasteUserAction, setEWasteUserAction] = useState();
  const [compostUserActionExist, setCompostUserActionExist] = useState(false);
  const [compostUserAction, setCompostUserAction] = useState(null);
  const [compostUserActionWeek, setCompostUserActionWeek] = useState<any>([]);
  const [mvpUserActionExist, setMVPUserActionExist] = useState(false);
  const [mvpCompostAction, setMVPCompostAction] = useState();
  const [ewasteAction, setEWasteAction] = useState();

  const [
    getCompostTrackList,
    { data: compostTrack, loading: compostTrackLoading },
  ] = useLazyQuery(GET_COMPOST_TRACK, {
    fetchPolicy: "network-only",
  });

  const [getUserActions, { data: userActions, loading: useActionsLoading, error: errrorfbdj }] =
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
    if(calLoading || compostTrackLoading || useActionsLoading || trackActionsLoading){
      setIsLoading(true);
    }else{
      setIsLoading(false);
    }
  }, [compostTrackLoading, useActionsLoading, trackActionsLoading, calLoading]);

  const loadUserActions = async (trackId: String, userId: String) => {
    if (userId) {
      setCalLoading(true);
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
        if (loggedInUserId) {
          const mvpTrackId = compostTrack?.tracks?.nodes[0]?.id;
          loadUserActions(mvpTrackId, loggedInUserId);
          getTrackActions({ variables: { trackId: mvpTrackId } });
        }
      }else{
        setMVPTrackExists(false);
        setCalLoading(false);
      }
    }
  }, [compostTrack]);

  useEffect(() => {
    if(userActions){
      setMVPUserActionExist(false);
      setEWasteUserAction(undefined);
      let eWastActionId = '';
      let compostActionId = '';
      if (userActions?.userActions?.nodes?.length > 0) {
        setCalLoading(true);
        userActions?.userActions?.nodes?.map((action: any) => {
          return action?.track?.trackActions?.nodes?.map((trackAction: any) => {
            if (trackAction?.dataTags?.includes("E-waste MVP")) {
              eWastActionId = trackAction?.actionId
            }
            if (trackAction?.dataTags?.includes("compost-mvp")) {
              compostActionId = trackAction?.actionId
            }
          });
        });

        if (eWastActionId !== '') {
          const actionWithEwasteMVPExist = userActions?.userActions?.nodes?.find((action: any) =>
            eWastActionId === action?.actionId
          );

          if (actionWithEwasteMVPExist) {
            const actionWithEwasteMVP = userActions?.userActions?.nodes?.find((action: any) => {
              return action?.track?.trackActions?.nodes?.some((trackAction: any) => {
                return trackAction?.dataTags?.includes("E-waste MVP");
              });
            });
            setEWasteUserAction(actionWithEwasteMVP);
            setEWasteUserActionExist(true);
          }
        }

        if (compostActionId !== '') {
          const actionWithCompostMVPExist = userActions?.userActions?.nodes?.find((action: any) =>
          compostActionId === action?.actionId
          );

          if (actionWithCompostMVPExist) {
            const actionWithCompostMVP = userActions?.userActions?.nodes?.find((action: any) => {
              return action?.track?.trackActions?.nodes?.some((trackAction: any) => {
                return trackAction?.dataTags?.includes("compost-mvp");
              });
            });
            setCompostUserActionWeek([...userActions?.userActionWeeks?.nodes]);
            setCompostUserAction(actionWithCompostMVP);
            setCompostUserActionExist(true);
          }
        }
        const compostAction = userActions?.userActions?.nodes?.find((item: any) =>
          item?.track?.dataTags?.includes("compost-mvp")
        );
        if (compostAction) {
          setMVPUserActionExist(true);
        }
      }
      setCalLoading(false);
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
    getCompostTrackList({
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
    compostUserAction,
    compostUserActionExist,
    ewasteAction,
    compostUserActionWeek,
    loadMVPCompostTrack,
  };
};

export default useTrackActions;