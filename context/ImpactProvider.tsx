import { useLazyQuery, useQuery } from "@apollo/client";
import {
  GET_IMPACT_BY_TAG,
  GET_USER_ACTION_WEEK_IMPACT,
} from "modules/Objects";
import React, { PropsWithChildren, useCallback, useEffect } from "react";
import { getDataTags } from "utils/impact";

const ImpactContext = React.createContext({
  getUserImpacts: () => {},
  actionWeekImpactLoading: false,
  impacts: [],
});

const ImpactProvider: React.FC<PropsWithChildren> = ({ children }) => {
  const [impacts, setImpacts] = React.useState([]);

  const [
    getUserImpacts,
    { data: userImpacts, loading: actionWeekImpactLoading,refetch },
  ] = useLazyQuery(GET_USER_ACTION_WEEK_IMPACT, {
    context: { clientName: "customBE" },
    fetchPolicy: "network-only",
  });
  useEffect(()=>{
    refetch()
  })
  useEffect(() => {
    if (userImpacts && 
      userImpacts.getUserActionWeekImpact && 
      userImpacts.getUserActionWeekImpact.length > 0 && 
      userImpacts.getUserActionWeekImpact[0].impacts) {
      setImpacts(userImpacts?.getUserActionWeekImpact?.[0].impacts ?? []);
    }
  }, [userImpacts]);

  return (
    <ImpactContext.Provider 
      value={{
        getUserImpacts,
        actionWeekImpactLoading,
        impacts: impacts,
      }}
    >
      {children}
    </ImpactContext.Provider>
  );
};

const useImpacts = () => React.useContext(ImpactContext);

export { ImpactProvider, useImpacts };
