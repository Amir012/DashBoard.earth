import React, { PropsWithChildren, useCallback, useEffect, useState } from 'react';
import { useLazyQuery } from "@apollo/client";
import { GET_USER_ACTION_COUNT } from "modules/Objects";

interface SproutsValue {
  updateSprouts: () => void;
  sproutsCount: number;
}

const SproutsContext = React.createContext<SproutsValue>({
  updateSprouts: () => {},
  sproutsCount: 0,
});

const SproutsProvider: React.FC<PropsWithChildren> = ({ children }) => {
  const [getUserActionCount, { data: sproutsData }] = useLazyQuery(GET_USER_ACTION_COUNT, {
    context: { clientName: 'customBE' },
    fetchPolicy: "no-cache",
  });


  const updateSprouts = useCallback(async () => {
    getUserActionCount();
  }, []);

  useEffect(() => {
    updateSprouts();
  }, [updateSprouts]);

  return (
    <SproutsContext.Provider
      value={{
        updateSprouts,
        sproutsCount: sproutsData?.getUserActionCount || 0,
      }}
    >
      {children}
    </SproutsContext.Provider>
  );
}

const useSprouts = () => React.useContext(SproutsContext);

export { useSprouts, SproutsProvider };