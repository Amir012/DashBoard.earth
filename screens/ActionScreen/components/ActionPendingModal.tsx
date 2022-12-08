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
import moment from 'moment';

interface Props {
    setActionPendingModalView: any
    pressShare: any
    pressDoIt: any
    updateAt: any
}

const ActionPendingModal: React.FC<Props> = ({ setActionPendingModalView, pressShare, pressDoIt, updateAt }) => {
    const language = useRecoilValue(LanguageData);
    const date = moment(updateAt).format('DD-MM-YYYY');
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
                <Text style={[styles.verifiedModalText, { textAlign: 'center' }]}>
                    {`${LanguageTranslation('ACTION_COMPLETE_DATE', language)} ${date} ${LanguageTranslation('ACTION_COMPLETE_NOT_VERIFIED', language)}`}
                </Text>
            </View>
            <View style={{ position: 'absolute', marginTop: 110, width: '100%' }}>
                <Button
                    label={LanguageTranslation('ACTION_COMPLETE_SHARE', language)}
                    style={styles.verifiedModalBtn}
                    onPress={pressShare}
                />
                <View style={styles.verifiedModalRowSubView}>
                    <TouchableOpacity onPress={()=>setActionPendingModalView(false)}>
                        <Text style={styles.verifiedDoitBtn}>
                            {LanguageTranslation('ACTION_COMPLETE_AGAIN', language)}
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={()=>pressDoIt()}>
                        <DoItIcon />
                    </TouchableOpacity>
                </View>
            </View>
        </ImageBackground>
    )
}
export default ActionPendingModal

