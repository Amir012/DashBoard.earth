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
  const [incrementStreakMutation, { data: incrementResult }] = useMutation(INCREMENT_STREAK, {
      context: { clientName: 'customBE' },
      fetchPolicy: "no-cache",
    });
  const [fetchStreakMutation, { data: fetchResult }] = useMutation(FETCH_STREAK, {
    context: { clientName: 'customBE' },
    fetchPolicy: "no-cache",
  });
  const [currentStreak, setCurrentStreak] = useState<number | undefined>(undefined);

  useEffect(() => {
    if (incrementResult?.fetchStreak?.streak) {
      setCurrentStreak(incrementResult.fetchStreak.streak);
    }
  }, [incrementResult?.fetchStreak?.streak]);

  useEffect(() => {
    if (fetchResult?.incrementStreak?.streak) {
      setCurrentStreak(fetchResult.incrementStreak.streak);
    }
  }, [fetchResult?.fetchStreak?.streak]);

  const incrementStreak = useCallback(async () => {
    incrementStreakMutation();
  }, []);

  const fetchStreak = useCallback(async () => {
    fetchStreakMutation();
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