import React, { useEffect, useState } from 'react';
import { Text, View, Image } from 'react-native';
import { useRecoilValue } from 'recoil';
import { LanguageData } from 'services/state';
import { LanguageTranslation } from 'utils/LanguageData';
import { styles } from './styles';

interface Props {
  styleProp: any;
  impactData: any
}

const VersionThreeCard: React.FC<Props> = ({
  styleProp,
  impactData,
}) => {
  const [impactDataList, setImpactDataList] = useState({});
  const language = useRecoilValue(LanguageData);

  useEffect(() => {
    setImpactDataList(impactData);
  }, [impactData]);

  const getImpactDiscription = (item: any, getDiscripion: any) => {
    let discription = '';
    item?.actionImpacts?.nodes?.map((val: any) => {
      val?.impact?.dataTags?.map((value: any) => {
        const tag = value.substr(value.length - 4, value.length - 1);
        if (tag === 'text') {
          discription =
            getDiscripion === 'discripion' ? val?.impact?.description : val?.impact?.richDescription;
        }
      });
    });
    return discription;
  };

  const getImpactIcon = (item: any) => {
    let icon = null;
    item?.actionImpacts?.nodes?.map((val: any) => {
      val?.impact?.dataTags?.map((value: any) => {
        const tag = value.substr(value.length - 4, value.length - 1);
        if (tag === 'text') {
          icon = val?.impact?.icon?.url;
        }
      });
    });
    return icon;
  };


  return (
    <View style={[{ ...styleProp, height: 170 }]}>
      <Text style={styles.KnowText}>{LanguageTranslation('DID_YOU_KNOW', language)}</Text>
      <View style={styles.impactRowViewVersionThree}>
        <Image
          source={
            getImpactIcon(impactDataList)
              ? { uri: getImpactIcon(impactDataList) }
              : require('../../../assets/images/Frame.png')
          }
          style={styles.impactImg}
        />
        <Text style={styles.impactDes} numberOfLines={5}>
          {getImpactDiscription(impactData, 'richDescription')}
        </Text>
      </View>
    </View>
  );
};
export default VersionThreeCard;
