import React from 'react';
import { Image, View, StyleSheet } from 'react-native';
import Colors from 'constants/Colors';
import { File } from 'modules/types';
import TitleText from 'components/TitleText';
import Typography from 'constants/Typography';
import { LanguageTranslation } from 'utils/LanguageData';
import { useRecoilState } from 'recoil';
import { LanguageData } from 'services/state';
interface Completor {
  id: string;
  displayName: string;
  profilePicture: File;
}

interface Props {
  completors: Completor[];
  totalCount?: number;
  labelStyle?: any;
  members?: any;
  trackstyle:any,
}

function stringToColor(string: string) {
  const newString: string = `${string}AA`;
  let hash = 0;
  let i;
  /* eslint-disable no-bitwise */
  for (i = 0; i < newString.length; i += 1) {
    hash = newString.charCodeAt(i) + ((hash << 5) - hash);
  }
  let color = '#';
  for (i = 0; i < 3; i += 1) {
    const value = (hash >> (i * 8)) & 0xff;
    color += `00${value.toString(16)}`.substr(-2);
  }
  /* eslint-enable no-bitwise */
  return color;
}

const WhoCompleted: React.FC<Props> = ({ completors,trackstyle, totalCount, labelStyle, members }) => {
  const language = useRecoilState(LanguageData);
  const moreCompletorsCount = totalCount - 3;
  return (
    <>
      {completors.length > 0 ? (
        <View style={styles.images}>
          {completors?.slice(0, 3).map((c, i) => {
            if (!c) return null;
            return c.profilePicture?.url ? (
              <Image
                style={[trackstyle?styles.image2:styles.image, trackstyle?{ right: i * 8.4 }:{ right: i * 15 }]}
                key={c?.id}
                source={{ uri: c.profilePicture?.url }}
              />
            ) : (
              <View
                key={c.id}
                style={[
                  trackstyle?styles.image2: 
                  styles.image,
                  styles.noAvatar,
                  trackstyle? {
                    right: i * 8,
                    backgroundColor: stringToColor(c?.displayName),
                  }:{ right: i * 15,
                    backgroundColor: stringToColor(c?.displayName),}
                ]}
              >
                <TitleText style={trackstyle?styles.noAvatarText2:styles.noAvatarText}>
                  {c?.displayName?.[0]?.toUpperCase()}
                </TitleText>
              </View>
            );
          })}
          {moreCompletorsCount ? (
            <TitleText style={[trackstyle?styles.text_2:styles.text, { marginLeft: completors.length <= 1 ? 5 : completors.length === 2 ? -5 : -10 }, Typography.Timestamp, labelStyle]}>
              {moreCompletorsCount > 0 && `+${moreCompletorsCount} `}
              {members
                ? LanguageTranslation('MEMBERS_CA', language[0])
                : LanguageTranslation('COMPLETED_THIS', language[0])}
            </TitleText>
          ) : (
            <TitleText style={[trackstyle?styles.text_2:styles.text, Typography.Timestamp]}>
              {members
                ? LanguageTranslation('MEMBERS_CA', language[0])
                : LanguageTranslation('COMPLETED_THIS', language[0])}
            </TitleText>
          )}
        </View>
      ) : null}
    </>
  );
};

const styles = StyleSheet.create({
  images: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  image: {
    borderWidth: 2,
    borderColor: Colors.lowContrastGround800,
    borderRadius: 15,
    width: 30,
    height: 30,
    resizeMode: 'cover',
  },
  image2: {
    borderWidth: 0.5,
    borderColor: Colors.lightGround400,
    borderRadius: 15,
    width: 19.042,
    height: 19.8,
    resizeMode: 'cover',
  },
  text_2:{
    color:Colors.primaryGround900,
  },
  text: {
    color: Colors.lightGround400,
  },
  noAvatarText: {
    textAlign: 'center',
    fontSize: 14,
    lineHeight: 28,
  },
  noAvatarText2: {
    textAlign: 'center',
    fontSize: 14,
    lineHeight: 20,
  },
  noAvatar: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default WhoCompleted;
