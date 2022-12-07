import React from 'react';
import { View, Text, ImageBackground, ScrollView } from 'react-native';
import { styles } from './styles';
import VerifiedIcon from 'assets/svg/VerifiedIcon.svg';
import Button from 'components/Button';
import { LanguageTranslation } from 'utils/LanguageData';
import { LanguageData } from 'services/state';
import { useRecoilValue } from 'recoil';
import { TouchableOpacity } from 'react-native-gesture-handler';
import DoItIcon from 'assets/svg/DoIt.svg'
import RejectShort from 'assets/svg/rejectShort.svg';

interface Props {
    setActionRejectedModalView:any
 }

const ActionRejectedModal: React.FC<Props> = ({ setActionRejectedModalView }) => {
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
                    {`Please upload another photo with the full tree in the picture frame.
                    \nPlease resubmit form with more details included.
                    \nPlease upload another photo with the full tree in the picture frame. 
                    \nPlease resubmit form with more details included.`}
                </Text>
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

