import React, { PropsWithChildren, useCallback, useEffect, useState } from 'react';
import { useLazyQuery, useMutation } from "@apollo/client";
import { GET_USER_ACTION_COUNT } from "modules/Objects";
import { FETCH_STREAK, INCREMENT_STREAK } from 'modules/Actions';

interface SproutsValue {
  updateSprouts: () => void;
  fetchStreak: () => void;
  incrementStreak: () => void;
  sproutsCount: number;
  currentStreak?: number;
}

const SproutsContext = React.createContext<SproutsValue>({
  updateSprouts: () => { },
  fetchStreak: () => { },
  incrementStreak: () => { },
  sproutsCount: 0,
  currentStreak: 0,
});

const SproutsProvider: React.FC<PropsWithChildren> = ({ children }) => {
  const [getUserActionCount, { data: sproutsData }] = useLazyQuery(GET_USER_ACTION_COUNT, {
    context: { clientName: 'customBE' },
    fetchPolicy: "no-cache",
  });
  const [incrementStreak, { data: incrementResult }] = useMutation(INCREMENT_STREAK, {
      context: { clientName: 'customBE' },
      fetchPolicy: "no-cache",
    });
  const [fetchStreak, { data: fetchResult }] = useMutation(FETCH_STREAK, {
    context: { clientName: 'customBE' },
    fetchPolicy: "no-cache",
  });
  const [currentStreak, setCurrentStreak] = useState<number | undefined>(undefined);

  useEffect(() => {
    if (fetchResult?.fetchStreak?.streak !== undefined && fetchResult?.fetchStreak?.streak !== null) {
      setCurrentStreak(fetchResult.fetchStreak.streak);
    }
  }, [fetchResult?.fetchStreak?.streak]);

  useEffect(() => {
    if (incrementResult?.incrementStreak?.streak !== undefined && incrementResult?.incrementStreak?.streak !== null) {
      setCurrentStreak(incrementResult.incrementStreak.streak);
    }
  }, [incrementResult?.incrementStreak?.streak]);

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