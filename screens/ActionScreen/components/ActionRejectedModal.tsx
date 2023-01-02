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
    setActionRejectedModalViewFun:any
    notesForRejection: any
    localeLeaderInfo: any
 }

const ActionRejectedModal: React.FC<Props> = ({ notesForRejection, setActionRejectedModalViewFun, localeLeaderInfo }) => {
    const language = useRecoilValue(LanguageData);

    const nl2br = (str: any, is_xhtml:any) => {
        if(str){
            let breakTag = (is_xhtml || typeof is_xhtml === 'undefined') ? `\n` : '<br>';
            let dataIs =  (str + '')?.replace(/[\[\]']+/g,'')?.replace(/([^>\r\n]?)(\r\n|\n\r|\r|\n)/g, '$1' + breakTag + '$2');
            dataIs = dataIs?.replace(/['"]+/g, '');
            dataIs = dataIs.replace(/\\n/g, "\n");
            return dataIs;
        }
        return '';
     } 
    return (
        <ImageBackground
            source={require("../../../assets/images/RejectedBackground.png")}
            style={styles.rejectedModalImage}
            resizeMode='stretch'
            borderTopLeftRadius={15}
            borderTopRightRadius={15}>
            <View style={[styles.verifiedModalRowView,{height:100}]}>
                <Text style={[styles.verifiedModalText, { width:'100%', textAlign: 'center', }]}>
                    {LanguageTranslation('ACTION_REJECTED', language)}
                </Text>
            </View>
            <ScrollView bounces={false} style={{ flex: 1, marginHorizontal: 26, marginTop: 45 }}>
                {notesForRejection?.map((item: any, index:any)=>{
                    return (
                        <View key={index} style={{flexDirection:'row'}}>
                            <Text style={[styles.rejectedModalMessage,{width:'5%'}]}>
                                •
                            </Text>
                            <Text style={[styles.rejectedModalMessage,{width:'95%'}]}>
                                {nl2br(item,undefined)}{`\n`}
                            </Text>
                        </View>
                    )
                })}
                <Text style={[styles.rejectedLocalLeaderMessage,{marginTop:10}]}>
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
                onPress={()=>setActionRejectedModalViewFun()}
                label={LanguageTranslation('ACTION_AGAIN', language)}
                style={[styles.verifiedModalBtn, { marginBottom: 40 }]}
            />
        </ImageBackground>
    )
}
export default ActionRejectedModal

