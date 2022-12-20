import Colors from 'constants/Colors';
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native'
import { useRecoilValue } from 'recoil';
import { LanguageData } from 'services/state';
import CrossWhite from 'assets/svg/CrossWhite.svg'
import { styles } from './styles';
import { LanguageTranslation } from 'utils/LanguageData';
import DoItIcon from 'assets/svg/DoIt.svg'
import DoItGreyIcon from 'assets/svg/DoItGrey.svg'

interface Props {
    setDoItModalViewFun: any
    setParentModalBack: any
    modalClicked: any
}
const DoItModal: React.FC<Props> = ({ setDoItModalViewFun, setParentModalBack, modalClicked }) => {
    const language = useRecoilValue(LanguageData);
    return (
        <View style={styles.doItModalView}>
            <View style={{ backgroundColor: Colors.black, borderTopLeftRadius: 15, borderTopRightRadius: 15 }}>
                <TouchableOpacity style={styles.doItCrossBtn} onPress={() => setParentModalBack()}>
                    <CrossWhite />
                </TouchableOpacity>
                <Text style={styles.doItTitle}>
                    {LanguageTranslation('ACTION_COMPLETE_AGAIN_PROGRESS', language)}
                </Text>
                <Text style={[styles.doItTitle, { marginTop: 20, marginBottom: 30 }]}>
                    {LanguageTranslation('ACTION_COMPLETE_AGAIN_SELECT', language)}
                </Text>
            </View>
            <View>
                <TouchableOpacity disabled={modalClicked === 'ActionPendingModal' ? true : false} onPress={() => setDoItModalViewFun()} style={[styles.verifiedModalRowSubView]}>
                    <View>
                        <Text style={[styles.verifiedDoitBtn,{color: modalClicked === 'ActionPendingModal'? Colors.iconGray : Colors.primaryGround900}]}>
                            {LanguageTranslation('ACTION_COMPLETE_AGAIN', language)}
                        </Text>
                        <View style={[styles.underLineStyle,{backgroundColor: modalClicked === 'ActionPendingModal'? Colors.iconGray : Colors.primaryGround900}]}/>
                    </View>
                    {modalClicked !== 'ActionPendingModal'?
                    <DoItIcon />:<DoItGreyIcon />}
                </TouchableOpacity>
            </View>
        </View>
    )
}
export default DoItModal