import React, { useCallback, useMemo, useEffect } from 'react';
import { TouchableOpacity, View, StyleSheet } from 'react-native';
import { Audio } from 'expo-av';
// import Slider from '@react-native-community/slider';
import Colors from 'constants/Colors';
import Play from 'assets/svg/play.svg';
import Pause from 'assets/svg/pause.svg';
import { AudioStatus } from './types';
import { ActivityIndicator } from 'react-native-paper';

interface Props {
  track: Audio.Sound;
  audioStatus: AudioStatus;
}

const AudioPlayer: React.FC<Props> = ({ track, audioStatus }) => {
  const { isPlaying, isBuffering } = audioStatus;
  const progress = useMemo(
    () =>
      audioStatus && audioStatus.positionMillis / audioStatus.durationMillis,
    [audioStatus]
  );

  useEffect(() => {
    return () => {
      track.pauseAsync();
    };
  }, []);

  const onSlide = useCallback((v: number) => {
    track.setPositionAsync(audioStatus?.durationMillis * v);
  }, []);

  const onTouchStart = useCallback(() => {
    track.pauseAsync();
  }, []);

  const onTouchEnd = useCallback(() => {
    track.playAsync();
  }, []);

  const onToggle = useCallback(async () => {
    const { positionMillis, durationMillis } = audioStatus;
    if (positionMillis === durationMillis) {
      await track.setPositionAsync(0);
    }
    if (isPlaying) {
      track?.pauseAsync();
    } else {
      track?.playAsync();
    }
  }, [audioStatus]);

  return (
    <View style={styles.player}>
      {/* <Slider
        style={styles.bar}
        minimumValue={0}
        maximumValue={1}
        minimumTrackTintColor={Colors.progressBarCompleted}
        maximumTrackTintColor={Colors.progressBar}
        thumbTintColor={Colors.progressBarPoint}
        value={progress}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        onValueChange={onSlide}
      /> */}
      <View style={styles.controlContainer}>
        {isBuffering ? (
          <ActivityIndicator color={Colors.touchResponsiveItems} size='small' />
        ) : (
          <TouchableOpacity style={styles.control} onPress={onToggle}>
            {isPlaying ? <Pause height={23} /> : <Play height={23} />}
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  player: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  bar: {
    flex: 1,
    marginRight: 10,
  },
  controlContainer: {
    width: 25,
  },
  control: {
    alignItems: 'center',
  },
});

export default AudioPlayer;
