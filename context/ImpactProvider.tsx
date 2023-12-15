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
  const [
    getUserImpacts,
    { data: userImpacts, loading: actionWeekImpactLoading },
  ] = useLazyQuery(GET_USER_ACTION_WEEK_IMPACT, {
    context: { clientName: "customBE" },
    fetchPolicy: "cache-and-network",
  });

  return (
    <ImpactContext.Provider
      value={{
        getUserImpacts,
        actionWeekImpactLoading,
        impacts: userImpacts?.getUserActionWeekImpact?.[0].impacts ?? [],
      }}
    >
      {children}
    </ImpactContext.Provider>
  );
};

const useImpacts = () => React.useContext(ImpactContext);

export { ImpactProvider, useImpacts };
