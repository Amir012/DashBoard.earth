import React, { PropsWithChildren, useCallback, useEffect, useState } from 'react';
import { useLazyQuery } from "@apollo/client";
import { GET_USER_ACTION_COUNT } from "modules/Objects";

interface SproutsValue {
  updateSprouts: () => void;
  fetchStreak: () => void;
  incrementStreak: () => void;
  sproutsCount: number;
  currentStreak: number;
}

const SproutsContext = React.createContext<SproutsValue>({
  updateSprouts: () => {},
  fetchStreak: () => {},
  incrementStreak: () => {},
  sproutsCount: 0,
  currentStreak: 0,
});

const SproutsProvider: React.FC<PropsWithChildren> = ({ children }) => {
  const [getUserActionCount, { data: sproutsData }] = useLazyQuery(GET_USER_ACTION_COUNT, {
    context: { clientName: 'customBE' },
    fetchPolicy: "no-cache",
  });
  
  const [currentStreak, setCurrentStreak] = useState(0);

  const incrementStreak = useCallback(async () => {
    setCurrentStreak((prev) => prev + 1);
  }, []);

  const fetchStreak = useCallback(async () => {
    setCurrentStreak(1);
  }, []);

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
        fetchStreak,
        incrementStreak,
        currentStreak,
      }}
    >
      {children}
    </SproutsContext.Provider>
  );
}

const useSprouts = () => React.useContext(SproutsContext);

export { useSprouts, SproutsProvider };