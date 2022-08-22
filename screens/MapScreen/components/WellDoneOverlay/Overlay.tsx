import React, { useState, useEffect, useMemo } from 'react';

import { StyleSheet, View, Animated, Dimensions, TouchableWithoutFeedback } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Portal } from 'react-native-portalize';
import Colors from 'constants/Colors';
import TitleText from 'components/TitleText';
import BlurOverlay from './BlurOverlay';

interface Props {}

interface Params {
  active: boolean;
  userFullName?: string;
  actionName?: string;
  onFullscreen?: () => void;
  onFinish?: () => void;
  onDismiss?: () => void;
}

const Overlay: React.FC<Props> = () => {
  const insets = useSafeAreaInsets();
  const [animation, setAnimation] = useState(new Animated.Value(0));
  const [canDismiss, setCanDismiss] = useState(true);
  const [params, setParams] = useState<Params>({
    active: false,
  });

  // const _onDismiss = useCallback(() => {
  //   if (canDismiss && params.onDismiss && params.onFinish) {
  //     params.onDismiss();
  //     clearTimeout(firstTimeout);
  //     clearTimeout(secondTimeout);
  //     clearTimeout(thirdTimeout);
  //     clearTimeout(lastTimeout);
  //     params?.onFinish?.();
  //   }
  // }, [canDismiss, params]);

  useEffect(() => {
    _setParams = setParams;
    return () => {
      _setParams = noop;
    };
  }, []);

  useEffect(() => {
    if (params.active) {
      setCanDismiss(false);
      firstTimeout = setTimeout(() => {
        Animated.timing(animation, {
          toValue: 1,
          duration: firstStepDuration,
          useNativeDriver: false,
        }).start(params.onFullscreen);
      }, firstStepTimeout);
      secondTimeout = setTimeout(() => {
        Animated.timing(animation, {
          toValue: 2,
          duration: secondStepDuration,
          useNativeDriver: false,
        }).start();
      }, secondStepTimeout);
      thirdTimeout = setTimeout(() => {
        Animated.timing(animation, {
          toValue: 3,
          duration: thirdStepDuration,
          useNativeDriver: false,
        }).start(() => {
          setCanDismiss(true);
        });
      }, thirdStepTimeout);
      lastTimeout = setTimeout(() => {
        Animated.timing(animation, {
          toValue: 4,
          duration: lastStepDuration,
          useNativeDriver: false,
        }).start(() => {
          BlurOverlay.update({ active: false });
          Overlay.update({ active: false });
          params?.onFinish?.();
        });
      }, lastStepTimeout);
    } else {
      clearTimeout(firstTimeout);
      clearTimeout(secondTimeout);
      clearTimeout(thirdTimeout);
      clearTimeout(lastTimeout);
      setCanDismiss(true);
      setAnimation(new Animated.Value(0));
    }
  }, [params.active]);

  const abbreviation = useMemo(() => {
    const username = params.userFullName || '';
    const array = username.split(' ');
    const firstLetter = array[0]?.charAt(0).toUpperCase() || '';
    const secondLetter = array[1]?.charAt(0).toUpperCase() || '';
    return firstLetter + secondLetter;
  }, [params]);

  return (
    params.active && (
      <Portal>
        <TouchableWithoutFeedback style={styles.sceneWrapper}>
          <View style={styles.sceneWrapper}>
            <Animated.View
              style={{
                position: 'absolute',
                bottom: animation.interpolate({
                  inputRange: [0, 1, 2, 3, 4],
                  outputRange: [
                    120 + insets.bottom,
                    0,
                    fullscreenHeight,
                    fullscreenHeight,
                    fullscreenHeight,
                  ],
                }),
                height: animation.interpolate({
                  inputRange: [0, 1, 2, 3, 4],
                  outputRange: [0, fullscreenHeight, scaledHeight, scaledHeight, scaledHeight],
                }),
                opacity: animation.interpolate({
                  inputRange: [0, 1, 2, 3, 4],
                  outputRange: [1, 1, 1, 1, 0],
                }),
                width: animation.interpolate({
                  inputRange: [0, 1, 2, 3, 4],
                  outputRange: [
                    fullscreenWidth,
                    fullscreenWidth,
                    scaledWidth,
                    scaledWidth,
                    scaledWidth,
                  ],
                }),
                borderRadius: animation.interpolate({
                  inputRange: [0, 1, 2, 3, 4],
                  outputRange: [0, 0, scaledWidth, scaledWidth , scaledWidth],
                }),
                backgroundColor: animation.interpolate({
                  inputRange: [0, 1, 2, 3, 3.01, 4],
                  outputRange: [
                    Colors.boldGreenGround,
                    Colors.boldGreenGround,
                    Colors.boldGreenGround,
                    Colors.boldGreenGround,
                    'transparent',
                    'transparent',
                  ],
                }),
              }}
            >
              <Animated.View
                style={[
                  styles.userNameWrapper,
                  {
                    height: scaledHeight,
                    width: scaledWidth,
                    borderWidth: 3.5,
                    borderRadius: scaledHeight / 2,
                    opacity: animation.interpolate({
                      inputRange: [0, 1, 1.99, 2, 3, 4],
                      outputRange: [0, 0, 0, 1, 1, 1],
                    }),
                  },
                ]}
              >
                <TitleText style={styles.userNameText}>{abbreviation || 'undefined'}</TitleText>

              </Animated.View>
            </Animated.View>

            <Animated.View
              pointerEvents="box-none"
              style={[
                styles.wellDoneTextWrapper,
                {
                  opacity: animation.interpolate({
                    inputRange: [0, 0.9, 1, 1.1, 2, 3, 4],
                    outputRange: [0, 0, 1, 0, 0, 0, 0],
                  }),
                },
              ]}
            >
              <TitleText style={styles.wellDoneText}>WELL DONE!</TitleText>
            </Animated.View>
          </View>
        </TouchableWithoutFeedback>
      </Portal>
    )
  );
};

const noop = () => {};
const fullscreenWidth = Dimensions.get('window').width;
const fullscreenHeight = Dimensions.get('window').height;
const scaledWidth = Dimensions.get('window').width;
const scaledHeight = Dimensions.get('window').height;
const firstStepTimeout = 120;
const firstStepDuration = 300;
const secondStepTimeout = 1000;
const secondStepDuration = 900;
const thirdStepTimeout = secondStepTimeout + 1000;
const thirdStepDuration = 1000;
const lastStepTimeout = thirdStepTimeout + 200;
const lastStepDuration = 500;

let _setParams = noop;
let firstTimeout;
let secondTimeout;
let thirdTimeout;
let lastTimeout;

const styles = StyleSheet.create({
  sceneWrapper: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
  },
  userNameWrapper: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    top: 0,
    left: 0,
    right: 0,
    width: scaledWidth,
    height: scaledHeight,
    borderRadius: scaledWidth / 2,
    borderWidth: 3.5,
    borderColor: Colors.secondary,
    backgroundColor: Colors.boldGreenGround,
  },
  userNameText: {
    color: Colors.secondary,
    fontSize: 30,
    lineHeight: 45,
    textAlign: 'center',
  },
  wellDoneText: {
    color: Colors.secondary,
    fontSize: 20,
  },
  wellDoneTextWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  wellDoneContainer: {
    position: 'absolute',
    width: '90%',
    height: 110,
    backgroundColor: Colors.lowContrastGround800,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.secondary,
    shadowOffset: {
      width: 1,
      height: 3,
    },
    shadowOpacity: 0.55,
    shadowRadius: 3,
    elevation: 2.5,
  },
  wellDoneDescriptionText: {
    marginTop: 14,
    color: Colors.white,
    fontSize: 16,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  arrowDown: {
    position: 'absolute',
    marginBottom: -15,
  },
  wellDoneStar1: {
    position: 'absolute',
    top: -20,
    left: 20,
    transform: [
      {
        scale: 0.7,
      },
    ],
  },
  wellDoneStar2: {
    position: 'absolute',
    right: 30,
    top: 15,
    transform: [
      {
        scale: 0.4,
      },
    ],
  },
  wellDoneStar3: {
    position: 'absolute',
    left: 30,
    bottom: -20,
    transform: [
      {
        scale: 0.4,
      },
    ],
  },
});

// @ts-ignore
Overlay.update = (params: Params) => {
  // @ts-ignore
  _setParams((prevParams) => ({ ...prevParams, ...params }));
};

export default Overlay;
