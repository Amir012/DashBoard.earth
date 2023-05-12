import React from "react";
import { Image, View } from "react-native";
import { File } from "modules/types";
import TitleText from "components/TitleText";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilState } from "recoil";
import { LanguageData } from "services/state";
import { styles } from "./styles";
interface Completor {
  id: string;
  displayName: string;
  profilePicture: File;
}

interface Props {
  completors: Completor[];
  totalCount: number;
  completed: any;
}

function stringToColor(string: string) {
  const newString: string = `${string}AA`;
  let hash = 0;
  let i;
  /* eslint-disable no-bitwise */
  for (i = 0; i < newString.length; i += 1) {
    hash = newString.charCodeAt(i) + ((hash << 5) - hash);
  }
  let color = "#";
  for (i = 0; i < 3; i += 1) {
    const value = (hash >> (i * 8)) & 0xff;
    color += `00${value.toString(16)}`.substr(-2);
  }
  /* eslint-enable no-bitwise */
  return color;
}

const WhoCompletedProgram: React.FC<Props> = ({
  completors,
  totalCount,
  completed,
}) => {
  const language = useRecoilState(LanguageData);
  const moreCompletorsCount = totalCount - 3;
  return (
    <>
      {completors.length > 0 ? (
        <View style={styles.whoCompletedImages}>
          {completors?.slice(0, 3).map((c, i) => {
            if (!c) return null;
            return c?.profilePicture?.url ? (
              <Image
                style={[styles.whoCompletedImage, { right: i * 7 }]}
                key={c?.id}
                source={{ uri: c?.profilePicture?.url }}
              />
            ) : (
              <View
                key={c?.id}
                style={[
                  styles.whoCompletedImage,
                  styles.whoCompltedNoAvatar,
                  {
                    right: i * 7,
                    backgroundColor: stringToColor(c?.displayName),
                  },
                ]}
              >
                <TitleText style={styles.whoCompletedNoAvatarText}>
                  {c?.displayName?.[0]?.toUpperCase()}
                </TitleText>
              </View>
            );
          })}
          {moreCompletorsCount ? (
            <View>
              {completed ? (
                <TitleText
                  numberOfLines={1}
                  style={[
                    styles.whoCompletedText,
                    { marginLeft: moreCompletorsCount < 4 ? 0 : -10 },
                  ]}
                >
                  {moreCompletorsCount > 0 && `+${moreCompletorsCount} `}
                </TitleText>
              ) : (
                <TitleText
                  numberOfLines={1}
                  style={[
                    styles.whoCompletedText,
                    { marginLeft: moreCompletorsCount < 4 ? 0 : -10 },
                  ]}
                >
                  {moreCompletorsCount > 0 && `+${moreCompletorsCount} `}
                  {LanguageTranslation("COMPLETED_THIS", language[0])}
                </TitleText>
              )}
            </View>
          ) : (
            <TitleText numberOfLines={1} style={styles.whoCompletedText}>
              {LanguageTranslation("COMPLETED_THIS", language[0])}
            </TitleText>
          )}
        </View>
      ) : null}
    </>
  );
};

export default WhoCompletedProgram;
