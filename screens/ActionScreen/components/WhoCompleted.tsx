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

const WhoCompleted: React.FC<Props> = ({ completors, totalCount, labelStyle, members }) => {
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
                style={[styles.image, { right: i * 15 }]}
                key={c?.id}
                source={{ uri: c.profilePicture?.url }}
              />
            ) : (
              <View
                key={c.id}
                style={[
                  styles.image,
                  styles.noAvatar,
                  {
                    right: i * 15,
                    backgroundColor: stringToColor(c?.displayName),
                  },
                ]}
              >
                <TitleText style={styles.noAvatarText}>
                  {c?.displayName?.[0]?.toUpperCase()}
                </TitleText>
              </View>
            );
          })}
          {moreCompletorsCount ? (
            <TitleText style={[styles.text, { marginLeft: completors.length <= 1 ? 5 : completors.length === 2 ? -5 : -15 }, Typography.Timestamp, labelStyle]}>
              {moreCompletorsCount > 0 && `+${moreCompletorsCount} `}
              {members
                ? LanguageTranslation('MEMBERS_CA', language[0])
                : LanguageTranslation('COMPLETED_THIS', language[0])}
            </TitleText>
          ) : (
            <TitleText style={[styles.text, Typography.Timestamp]}>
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
  text: {
    color: Colors.lightGround400,
  },
  noAvatarText: {
    textAlign: 'center',
    fontSize: 14,
    lineHeight: 28,
  },
  noAvatar: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default WhoCompleted;
