import React from "react";

import { storageService } from "services/storage";

export function useSignUp() {
  const [signUp, setSignUp] = React.useState<boolean | null>(null);
  const [loading, setLoading] = React.useState(false);

  const fetchSignUp = async () => {
    setLoading(true);
    const signUp = await storageService.getSignUp();
    setSignUp(signUp);
    setLoading(false);
  };

  React.useEffect(() => {
    fetchSignUp();
  }, []);

  return { loading, shouldSignUp: signUp };
}
