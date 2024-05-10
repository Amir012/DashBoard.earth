import React, {
  PropsWithChildren,
  useCallback,
  useEffect,
  useState,
} from "react";
import { useLazyQuery, useMutation } from "@apollo/client";
import { GET_USER_ACTION_COUNT } from "modules2/Objects";
import { INCREMENT_STREAK, FETCH_STREAK } from "modules2/Actions";

interface SproutsValue {
  updateSprouts: () => void;
  fetchStreak: () => void;
  incrementStreak: () => void;
  sproutsCount: number;
  currentStreak?: number;
}

const SproutsContext = React.createContext<SproutsValue>({
  updateSprouts: () => {},
  fetchStreak: () => {},
  incrementStreak: () => {},
  sproutsCount: 0,
  currentStreak: 0,
});

const SproutsProvider: React.FC<PropsWithChildren> = ({ children }) => {
  const [getUserActionCount, { data: sproutsData }] = useLazyQuery(
    GET_USER_ACTION_COUNT,
    {
      context: { clientName: "customBE" },
      fetchPolicy: "no-cache",
    }
  );
  const [
    incrementStreak,
    { data: incrementResult, loading: incrementLoading },
  ] = useMutation(INCREMENT_STREAK, {
    context: { clientName: "customBE" },
    fetchPolicy: "no-cache",
  });
  const [fetchStreak, { data: fetchResult, loading: fetchLoading }] =
    useMutation(FETCH_STREAK, {
      context: { clientName: "customBE" },
      fetchPolicy: "no-cache",
    });
  const [currentStreak, setCurrentStreak] = useState<number | undefined>(
    undefined
  );

  useEffect(() => {
    if (!fetchLoading && fetchResult?.fetchStreak) {
      setCurrentStreak(fetchResult.fetchStreak.streak);
    }
  }, [fetchResult?.fetchStreak?.streak]);

  useEffect(() => {
    if (!incrementLoading && incrementResult?.incrementStreak) {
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
};

const useSprouts = () => React.useContext(SproutsContext);

export { useSprouts, SproutsProvider };
