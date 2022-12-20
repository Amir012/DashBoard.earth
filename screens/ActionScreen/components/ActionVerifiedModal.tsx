import React from 'react';
import { View, Text, ImageBackground, TouchableOpacity } from 'react-native';
import { styles } from './styles';
import VerifiedIcon from 'assets/svg/VerifiedIcon.svg';
import Button from 'components/Button';
import { LanguageTranslation } from 'utils/LanguageData';
import { LanguageData } from 'services/state';
import { useRecoilValue } from 'recoil';
import DoItIcon from 'assets/svg/DoIt.svg'

interface Props {
    setActionVerifiedModalViewFun: any
    pressShare: any
    pressDoIt: any
    verified: any
    date: any
}

const ActionVerifiedModal: React.FC<Props> = ({ setActionVerifiedModalViewFun, verified, date, pressShare, pressDoIt }) => {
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
                <VerifiedIcon />
                <Text style={[styles.verifiedModalText, { textAlign: 'center' }]}>
                    {`${LanguageTranslation('ACTION_TOOK_THIS_ACTION', language)} ${date} ${LanguageTranslation('ACTION_VERIFIED_ON', language)} ${verified}.`}
                </Text>
            </View>
            <View style={{ position: 'absolute', marginTop: 85, width: '100%' }}>
                <Button
                    label={LanguageTranslation('ACTION_COMPLETE_SHARE', language)}
                    style={styles.verifiedModalBtn}
                    onPress={pressShare}
                />
                <View>
                    <View style={styles.verifiedModalRowSubView}>
                        <View>
                            <TouchableOpacity onPress={()=>setActionVerifiedModalViewFun()}>
                                <Text style={styles.verifiedDoitBtn}>
                                    {LanguageTranslation('ACTION_COMPLETE_AGAIN', language)}
                                </Text>
                            </TouchableOpacity>
                            <View style={styles.underLineStyle}/>
                        </View>
                        <TouchableOpacity onPress={()=>pressDoIt()}>
                            <DoItIcon />
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </ImageBackground>
    )
}
export default ActionVerifiedModal

