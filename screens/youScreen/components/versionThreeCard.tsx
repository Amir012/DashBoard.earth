import React, { useEffect, useState } from 'react';
import { Text, View, Image } from 'react-native';
import { styles } from './styles';
import { countValue } from 'screens/ProgramsDetailView/ProgramRefectorFunction';

const VersionThreeCard: React.FC<Props> = ({
  styleProp,
  impactData,
}) => {
  const [impactDataList, setImpactDataList] = useState({});

  useEffect(() => {
    setImpactDataList(impactData);
  }, [impactData]);

  const getImpactUnitValue = (item) => {
    let totalImpact = 0;
    item?.actionImpacts?.nodes?.map(({ impact }) => {
      impact?.dataTags?.map((value) => {
        const tag = value.substr(value.length - 1);
        if (tag === '1') {
          if (impact?.impactUnitValue !== null) {
            totalImpact = totalImpact + parseInt(impact?.impactUnitValue);
          }
        }
      });
    });
    return countValue(totalImpact * item?.userActions?.totalCount);
  };

  const getImpactDiscription = (item, getDiscripion) => {
    let discription = '';
    item?.actionImpacts?.nodes?.map(({ impact }) => {
      impact?.dataTags?.map((value) => {
        const tag = value.substr(value.length - 4, value.length - 1);
        if (tag === 'text') {
          discription =
            getDiscripion === 'discripion' ? impact?.description : impact?.richDescription;
        }
      });
    });
    return discription;
  };

  const getImpactIcon = (item) => {
    let icon = null;
    item?.actionImpacts?.nodes?.map(({ impact }) => {
      impact?.dataTags?.map((value) => {
        const tag = value.substr(value.length - 4, value.length - 1);
        if (tag === 'text') {
          icon = impact?.icon?.url;
        }
      });
    });
    return icon;
  };

  return (
    <View style={[styles.impactView,{...styleProp,height:350}]}>
      <Text style={styles.impactThemeText}>{'impacts Theme '}</Text>
      <View style={styles.impactHorizontalBorder} />
      <Text style={styles.impactUnitText}>{getImpactUnitValue(impactDataList)}</Text>
      <Text style={styles.impectDes}>{getImpactDiscription(impactDataList, 'discripion')}</Text>
      <View style={styles.impactHorizontalBorderOne} />
      <Text style={styles.KnowText}>{'Did you know?'}</Text>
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
      <View style={styles.impactHorizontalBorderVersionTwo} />
    </View>
  );
};
export default VersionThreeCard;
