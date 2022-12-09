import React from 'react';
import { View, Text, ImageBackground, ScrollView } from 'react-native';
import { mdStyles, styles } from './styles';
import Button from 'components/Button';
import { LanguageTranslation } from 'utils/LanguageData';
import { LanguageData } from 'services/state';
import { useRecoilValue } from 'recoil';
import RejectShort from 'assets/svg/rejectShort.svg';
import Markdown from "react-native-markdown-display";

interface Props {
    setActionRejectedModalView:any
    notesForRejection: any
    localeLeaderInfo: any
 }

const ActionRejectedModal: React.FC<Props> = ({ notesForRejection, setActionRejectedModalView, localeLeaderInfo }) => {
    const language = useRecoilValue(LanguageData);
    return (
        <ImageBackground
            source={require("../../../assets/images/RejectedBackground.png")}
            style={styles.rejectedModalImage}
            resizeMode="cover"
            borderTopLeftRadius={15}
            borderTopRightRadius={15}
        >
            <View style={styles.verifiedModalRowView}>
                <RejectShort />
                <Text style={[styles.verifiedModalText, { textAlign: 'center', }]}>
                    {LanguageTranslation('ACTION_REJECTED', language)}
                </Text>
            </View>
            <ScrollView bounces={false} style={{ flex: 1, marginHorizontal: 26, marginTop: 60 }}>
                <Text style={styles.rejectedModalMessage}>
                    {notesForRejection ?? `Please upload another photo with the full tree in the picture frame.
                    \nPlease resubmit form with more details included.`}
                </Text>
                <Text style={styles.rejectedLocalLeaderMessage}>
                    {LanguageTranslation('LOCAL_LEADER_COMPLETE_AGAIN', language)}
                </Text>
                <Text style={styles.rejectedLocalLeaderMessage}>
                    {LanguageTranslation('LOCAL_LEADER_THANKS', language)}
                </Text>
                <Markdown style={mdStyles}>
                        {localeLeaderInfo || ''}
                    </Markdown>
            </ScrollView>
            <Button
                onPress={()=>setActionRejectedModalView(false)}
                label={LanguageTranslation('ACTION_AGAIN', language)}
                style={[styles.verifiedModalBtn, { marginBottom: 40 }]}
            />
        </ImageBackground>
    )
}
export default ActionRejectedModal

