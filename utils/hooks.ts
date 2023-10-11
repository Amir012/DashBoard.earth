import { useEffect, useRef } from "react"

const delay = (ms: number) => new Promise(
  resolve => setTimeout(resolve, ms)
);


export const useDelayedMountHook = (callback: any) => {
  useEffect(() => {
    (async () => {
      if (!callback) {
        return;
      }
  
      await delay(1500);
      callback()
    })();
  }, [])
}
