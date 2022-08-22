import wait from 'utils/wait';
import Overlay from './Overlay';
import BlurOverlay from './BlurOverlay';
import ActionMarkers from './ActionMarkers';

const _onFinish = () => {};

export const startAnimation = (
  userId: any,
  action: any,
  userProfile: any,
  zipCode: any,
  onAnimationDidStart: () => void
) => {
  Overlay.update({
    active: true,
    userFullName: userProfile?.displayName,
    actionName: action.title,
    onFinish: () => {
      // @ts-ignore
      _onFinish(ActionMarkers.getLastMarker());
    },
    onFullscreen: () => {
      // call the mutation

      // zipCodeToLocation(zipCode).then((location) =>
      //   ActionMarkers.addMarker({
      //     id: Math.random(),
      //     location,
      //     action,
      //     userId,
      //     userData: userProfile,
      //   })
      // );
      wait(50).then(onAnimationDidStart);
      wait(350).then(() => BlurOverlay.update({ active: true }));
    },
    onDismiss: () => {
      Overlay.update({ active: false });
      BlurOverlay.update({ active: false });
    },
  });
};

// export const onAnimationFinish = (callback: (...args: any) => void) => {
//   _onFinish = callback;
// };

export const getCountOfCompletedActions = () => {
  return ActionMarkers.getCountOfMarkers();
};
