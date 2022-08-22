import React, { useState, useEffect } from 'react';

import { StyleSheet, TouchableWithoutFeedback } from 'react-native';
import { BlurView } from 'expo-blur';

interface Props {}

interface Params {
  active: boolean;
}

const BlurOverlay: React.FC<Props> = () => {
  const [params, setParams] = useState<Params>({
    active: false,
  });
  useEffect(() => {
    _setParams = setParams;
    return () => {
      _setParams = noop;
    };
  }, []);
  return (
    params.active && (
      <TouchableWithoutFeedback
        onPress={() => setParams({ active: false })}
        style={styles.blurViewWrapper}
      >
        <BlurView intensity={90} style={styles.blurView} />
      </TouchableWithoutFeedback>
    )
  );
};

const noop = () => {};

let _setParams = noop;

const styles = StyleSheet.create({
  blurViewWrapper: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  blurView: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
});

// @ts-ignore
BlurOverlay.update = (params: Params) => {
  // @ts-ignore
  _setParams((prevParams) => ({ ...prevParams, ...params }));
};

export default BlurOverlay;
