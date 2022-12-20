import React from 'react';
import { View, Text, ImageBackground, TouchableOpacity } from 'react-native';
import { styles } from './styles';
import PendingIcon from 'assets/svg/Pending.svg';
import Button from 'components/Button';
import { LanguageTranslation } from 'utils/LanguageData';
import { LanguageData } from 'services/state';
import { useRecoilValue } from 'recoil';
import DoItIcon from 'assets/svg/DoIt.svg'
import moment from 'moment';
import Colors from 'constants/Colors';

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
            <View style={{ position: 'absolute', marginTop: 85, width: '100%' }}>
                <Button
                    label={LanguageTranslation('ACTION_COMPLETE_SHARE', language)}
                    style={styles.verifiedModalBtn}
                    onPress={pressShare}
                />
                <View>
                    <View style={styles.verifiedModalRowSubView}>
                        <View>
                            <TouchableOpacity disabled={true} onPress={()=>setActionPendingModalView(false)}>
                                <Text style={[styles.verifiedDoitBtn,{color:Colors.iconGray}]}>
                                    {LanguageTranslation('ACTION_COMPLETE_AGAIN', language)}
                                </Text>
                            </TouchableOpacity>
                            <View style={[styles.underLineStyle,{backgroundColor:Colors.iconGray}]}/>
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
export default ActionPendingModal

