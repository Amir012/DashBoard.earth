import { useLazyQuery, useMutation } from "@apollo/client";
import {
  All_Track_Action,
  CREATE_COMPOST_USER_ACTION_WEEK,
  GET_COMPOST_TRACK,
  GET_TRACK_ACTIONS,
  GET_USER_ACTIONS,
} from "modules/Actions";
import { useEffect, useState } from "react";
import { useRecoilValue } from "recoil";
import { apiClient2 } from "services/api";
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
  ohmConnectActionExist: boolean;
  ohmConnectAction: any;
  ohmConnectUserAction: any;
  recurringActions:any;
  nonRecurringActions:any;
  PlantMealUserAction:any;
  PlantBaseAction:any;
  loadMVPCompostTrack: (userId: String) => Promise<void>;
  loadTrackAction:()=>void;
  createCompostUserActionWeek: (variables: any) => Promise<void>;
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
  const [ohmConnectActionExist, setOhmConnectActionExist] = useState(false);
  const [ohmConnectAction, setOhmConnectAction] = useState();
  const [ohmConnectUserAction, setOhmConnectUserAction] = useState();
  const [PlantMealUserAction, setPlantMealUserAction] = useState();
  const [PlantBaseAction, setPlantBaseAction] = useState();
  const [recurringActions, setRecurringActions] = useState([]);
  const [nonRecurringActions, setNonRecurringActions] = useState([]);

  const [createCompostUserActionWeek, { data: resultCompostUserActionWeek }] = useMutation(
    CREATE_COMPOST_USER_ACTION_WEEK
  );
  
  const [
    getCompostTrackList,
    { data: compostTrack, loading: compostTrackLoading },
  ] = useLazyQuery(GET_COMPOST_TRACK, {
    fetchPolicy: "network-only",
  });
  const [
    getActions,
    { data: Actions, loading: ActionsLoading },
  ] = useLazyQuery(All_Track_Action, {
    context: { clientName: 'customBE' },
    fetchPolicy: "no-cache",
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
    if(calLoading || compostTrackLoading || useActionsLoading || trackActionsLoading || ActionsLoading){
      setIsLoading(true);
    }else{
      setIsLoading(false);
    }
  }, [compostTrackLoading, useActionsLoading, trackActionsLoading, calLoading,ActionsLoading]);

  const loadUserActions = async (trackId: String, userId: String) => {
    if (userId) {
      setCalLoading(true);
      getUserActions({ variables: { userId, trackId } });
    }
  };
  useEffect(() => {
    if (!ActionsLoading && Actions) {
      const actionsArray = Actions.getActionDetails;
  
      const recurring = actionsArray.filter(action => action?.isRecurring);
      const nonRecurring = actionsArray.filter(action => !action?.isRecurring);

      setRecurringActions(recurring);
      setNonRecurringActions(nonRecurring);
    }
  }, [Actions, ActionsLoading]);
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
      setOhmConnectAction(undefined);
      let eWastActionId = '';
      let compostActionId = '';
      let ohmConnectActionId = '';
      let PlantMealActionId='';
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
            if (trackAction?.dataTags?.includes("OhmconnectMVP")) {
              ohmConnectActionId = trackAction?.actionId
            }
            if(trackAction?.dataTags?.includes("plant-based-meals")){
              PlantMealActionId = trackAction?.actionId
            }
          });
        });

        if (ohmConnectActionId !== '') {
          const actionWithOhmConnectMVPExist = userActions?.userActions?.nodes?.find((action: any) =>
            ohmConnectActionId === action?.actionId
          );

          if (actionWithOhmConnectMVPExist) {
            const actionWithOhmConnectMVP = userActions?.userActions?.nodes?.find((action: any) => {
              return action?.track?.trackActions?.nodes?.some((trackAction: any) => {
                return trackAction?.dataTags?.includes("OhmconnectMVP");
              });
            });
            setOhmConnectUserAction(actionWithOhmConnectMVP);
            setOhmConnectActionExist(true);
          }
        }
        if (PlantMealActionId !== '') {
          const actionWithPlantMealMVPExist = userActions?.userActions?.nodes?.find((action: any) =>
          PlantMealActionId === action?.actionId
          );

          if (actionWithPlantMealMVPExist) {
            const actionWithPlantMealMVP = userActions?.userActions?.nodes?.find((action: any) => {
              return action?.track?.trackActions?.nodes?.some((trackAction: any) => {
                return trackAction?.dataTags?.includes("plant-based-meals");
              });
            });
            setPlantMealUserAction(actionWithPlantMealMVP);
          }
        }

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
            setCompostUserActionWeek([...userActions?.userActionWeeks?.nodes]);
            setCompostUserAction(actionWithCompostMVPExist);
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
      const PlantBaseAction = trackActions?.track?.trackActions?.nodes?.find(
        (item: any) => item?.dataTags?.includes("plant-based-meals")
      );
      if (PlantBaseAction) {
        setPlantBaseAction(PlantBaseAction);
      }
    }
  }, [trackActions]);

  useEffect(() => {
    if (resultCompostUserActionWeek) {
      setCompostUserActionWeek([resultCompostUserActionWeek?.createUserActionWeek?.userActionWeek]);
    }
  }, [resultCompostUserActionWeek]);

  const loadMVPCompostTrack = async (userId: String) => {
    await getCompostTrackList({
      variables: {
        userId: userId,
        datatag: ["compost-mvp"],
      },
    });
  };
  const loadTrackAction=()=>{ 
    getActions();
  }
  const createUserActionWeek = async (variables: any) => {
    await createCompostUserActionWeek(
      variables,
    );
  }

  return {
    isLoading,
    mvpTrackExists,
    mvpTrackData,
    eWasteUserActionExist,
    eWasteUserAction,
    mvpUserActionExist,
    mvpCompostAction,
    PlantBaseAction,
    compostUserAction,
    recurringActions,
    nonRecurringActions,
    compostUserActionExist,
    ewasteAction,
    compostUserActionWeek,
    ohmConnectActionExist,
    ohmConnectAction,
    ohmConnectUserAction,
    PlantMealUserAction,
    loadMVPCompostTrack,
    loadTrackAction,
    createCompostUserActionWeek: createUserActionWeek,
  };
};

export default useTrackActions;