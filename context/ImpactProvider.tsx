import React, { PropsWithChildren, useEffect } from "react";

import { useLazyQuery } from "@apollo/client";
import { GET_USER_ACTION_WEEK_IMPACT } from "modules/Objects";
import { UserImpact } from "modules/Objects/types";

type ImpactContextType = {
  getUserImpacts: () => void;
  actionWeekImpactLoading: boolean;
  impacts: UserImpact[];
};

const ImpactContext = React.createContext<ImpactContextType>({
  getUserImpacts: () => {},
  actionWeekImpactLoading: false,
  impacts: [],
});

const ImpactProvider: React.FC<PropsWithChildren> = ({ children }) => {
  const [impacts, setImpacts] = React.useState<UserImpact[]>([]);

  const [
    getUserImpacts,
    { data: userImpacts, loading: actionWeekImpactLoading, refetch },
  ] = useLazyQuery(GET_USER_ACTION_WEEK_IMPACT, {
    context: { clientName: "customBE" },
    fetchPolicy: "network-only",
  });
  useEffect(() => {
    refetch();
  });
  useEffect(() => {
    if (
      userImpacts &&
      userImpacts.getUserActionWeekImpact &&
      userImpacts.getUserActionWeekImpact.length > 0 &&
      userImpacts.getUserActionWeekImpact[0].impacts
    ) {
      setImpacts(userImpacts?.getUserActionWeekImpact?.[0].impacts ?? []);
    }
  }, [userImpacts]);

  return (
    <ImpactContext.Provider
      value={{
        getUserImpacts,
        actionWeekImpactLoading,
        impacts,
      }}
    >
      {children}
    </ImpactContext.Provider>
  );
};

const useImpacts = () => React.useContext(ImpactContext);

export { ImpactProvider, useImpacts };
