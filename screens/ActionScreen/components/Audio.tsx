import React, { useEffect, useState } from "react";
import { StyleSheet, View, Image } from "react-native";
import { Audio, AVPlaybackStatus } from "expo-av";
import TitleText from "components/TitleText";
import RegularText from "components/RegularText";
import AudioPlayer from "components/Audio";
import { AudioStatus } from "components/Audio/types";
import AudioIcon from "assets/svg/audio.svg";
import Colors from "constants/Colors";
import { analytics } from "services/analytics";
import { useSegment } from "../../../hooks/useSegment";
import { LoggedInUserId } from "services/state";
import { useRecoilValue } from "recoil";

interface Props {
  image: string;
  audio: any;
}

const AudioAction: React.FC<Props> = ({ audio, image }) => {
  const [audioStatus, setAudioStatus] = useState<AVPlaybackStatus>();
  const [audioTrack, setAudioTrack] = useState<Audio.Sound>();
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const { Segment } = useSegment();

  useEffect(() => {
    (async () => {
      try {
        if (audioTrack) {
          return;
        }
        const sound = new Audio.Sound();
        sound.setOnPlaybackStatusUpdate(setAudioStatus);
        await sound.loadAsync({ uri: audio.link });
        analytics.track("discovery - start listen to why");
        if (loggedInUserId) {
          Segment?.cio?.track(loggedInUserId, {
            name: "discovery - start listen to why",
          });
        }
        setAudioTrack(sound);
      } catch (error) {
        // console.log('audio', error);
      }
    })();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.top}>
        <View style={styles.description}>
          <Image style={styles.audioImage} source={{ uri: image }} />
          <View style={{ flex: 1 }}>
            <TitleText style={styles.title}>LISTEN</TitleText>
            <RegularText style={styles.audioDescription}>
              Heat and health in american cities
            </RegularText>
          </View>
        </View>
        <View style={styles.iconBackground}>
          <AudioIcon width={32} height={32} />
        </View>
      </View>
      {!!audioTrack && !!audioStatus && (
        <AudioPlayer
          track={audioTrack}
          audioStatus={audioStatus as AudioStatus}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.secondary,
    borderRadius: 15,
    padding: 15,
    marginBottom: 10,
  },
  top: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  description: {
    flexDirection: "row",
    flex: 1,
    paddingRight: 30,
  },
  audioImage: {
    width: 74,
    height: 74,
    resizeMode: "cover",
    borderRadius: 10,
    marginRight: 15,
  },
  title: {
    color: Colors.touchResponsiveItems,
    fontSize: 15,
    lineHeight: 17,
    marginBottom: 12,
  },
  audioDescription: {
    color: Colors.touchResponsiveItems,
    textDecorationLine: "underline",
    fontSize: 15,
    lineHeight: 17,
  },
  iconBackground: {
    borderWidth: 1,
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.lightGround400,
  },
});

export default AudioAction;
