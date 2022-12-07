import React from 'react';
import { View, Text, ImageBackground } from 'react-native';
import { styles } from './styles';
import PendingIcon from 'assets/svg/Pending.svg';
import Button from 'components/Button';
import { LanguageTranslation } from 'utils/LanguageData';
import { LanguageData } from 'services/state';
import { useRecoilValue } from 'recoil';
import { TouchableOpacity } from 'react-native-gesture-handler';
import DoItIcon from 'assets/svg/DoIt.svg'

interface Props {
    setActionPendingModalView:any
 }

const ActionPendingModal: React.FC<Props> = ({ setActionPendingModalView }) => {
    const language = useRecoilValue(LanguageData);
    return (
        <ImageBackground
            source={require("../../../assets/images/verifiedBackground.png")}
            style={styles.verifiedModalImage}
            resizeMode="cover"
            borderTopLeftRadius={15}
            borderTopRightRadius={15}
        >
            <View style={styles.verifiedModalRowView}>
                <PendingIcon />
                <Text style={styles.verifiedModalText}>
                    {"You completed this action on [date] and it has not been verified yet."}
                </Text>
            </View>
            <Button
                label={LanguageTranslation('ACTION_COMPLETE_SHARE', language)}
                style={styles.verifiedModalBtn}
            />
            <TouchableOpacity onPress={()=>setActionPendingModalView(false)} style={styles.verifiedModalRowSubView}>
                <Text style={styles.verifiedDoitBtn}>
                    {LanguageTranslation('ACTION_COMPLETE_AGAIN', language)}
                </Text>
                <DoItIcon />
            </TouchableOpacity>
        </ImageBackground>
    )
}
export default ActionPendingModal

