import wait from 'utils/wait';
import { UserAction } from 'modules/Actions';
import Overlay from './Overlay';
import BlurOverlay from './BlurOverlay';

export const startAnimation = (userAction: UserAction): Promise<void> => {
  return new Promise((resolve, reject) => {
    Overlay.update({
      active: true,
      userFullName: userAction?.user?.displayName,
      actionName: userAction?.action?.title,
      onFinish: () => {},
      onFullscreen: () => {
        wait(350).then(() => BlurOverlay.update({ active: true }));
        resolve();
      },
    });
  });
};
