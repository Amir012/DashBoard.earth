import React, { useEffect, useState } from 'react';
import { Text, View, Image, FlatList } from 'react-native';
import { styles } from './styles';
import { LanguageTranslation } from 'utils/LanguageData';
import { useRecoilState } from 'recoil';
import { LanguageData } from 'services/state';
import Button from 'components/Button';
import CustomYouButton from './CustomYouButton';
import Colors from 'constants/Colors';
import { countValue } from 'screens/ProgramsDetailView/ProgramRefectorFunction';

const VersionThreeCard: React.FC<Props> = ({
  onPressSavedAction,
  onPressAction,
  onPress,
  impactData,
}) => {
  const language = useRecoilState(LanguageData);
  const [impactDataList, setImpactDataList] = useState([]);

  useEffect(() => {
    let data: any = [];
    let displayData: any = [];
    let finalData: any = [];
    // console.log(impactData?.userTracks);
    if (impactData?.userTracks?.totalCount > 0) {
      impactData?.userTracks?.nodes?.map((item) => {
        item?.track?.trackActions?.nodes?.map((trackActions) => {
          if (trackActions?.action?.actionImpacts?.nodes?.length > 0) {
            data.push(trackActions?.action);
          }
        });
      });
    }
    data?.filter((value) => {
      value?.actionImpacts?.nodes?.map(({ impact }) =>
        impact?.dataTags?.map((tag) => {
          if (tag === 'you impact display' || tag === 'you-impact-display') {
            let existData = displayData?.find((data) => value?.id === data?.id);
            if (!existData) {
              displayData.push(value);
            }
          }
        })
      );
    });
    setImpactDataList(displayData);
  }, [impactData]);

  const DataIs = (listDataForDisplay) => {
    if (listDataForDisplay?.length > 0) {
      var array: any = [];
      var finalArray: any = [];
      var impactArray: any = [];
      let totalCount1 = 0,
        totalCount2 = 0,
        totalCount3 = 0;
      let unitValueCount = 0;

      listDataForDisplay?.map((impactData) => {
        impactData?.impact?.nodes?.map((item) => {
          if (item?.impact?.dataTags) {
            item?.impact?.dataTags?.map((value) => {
              if (
                value === 'you impact 1-1' ||
                value === 'you impact 1-2' ||
                value === 'you impact 1-3'
              ) {
                const totalCount = item?.impact?.impactUnitValue * impactData?.totalCount;
                if (value === 'you impact 1-1') {
                  totalCount1 = totalCount1 + totalCount;
                }
                if (value === 'you impact 1-2') {
                  totalCount2 = totalCount2 + totalCount;
                }
                if (value === 'you impact 1-3') {
                  totalCount3 = totalCount3 + totalCount;
                }
                array.push({
                  ...item,
                  dataTags: item?.impact?.dataTags,
                  tag: value,
                  impactValue: totalCount,
                });
              }
            });
          }
        });
      });
      array?.map((item) => {
        item?.dataTags?.map((value) => {
          if (item?.tag === 'you impact 1-1' && value === 'you-impact-display') {
            finalArray.push({
              ...item,
              dataTags: item?.dataTags,
              tag: item?.tag,
              impactValue: totalCount1,
            });
          }
          if (item?.tag === 'you impact 1-2' && value === 'you-impact-display') {
            finalArray.push({
              ...item,
              dataTags: item?.dataTags,
              tag: item?.tag,
              impactValue: totalCount2,
            });
          }
          if (item?.tag === 'you impact 1-3' && value === 'you-impact-display') {
            finalArray.push({
              ...item,
              dataTags: item?.dataTags,
              tag: item?.tag,
              impactValue: totalCount3,
            });
          }
        });
      });
      let impact1 = finalArray?.find((item) => item.tag === 'you impact 1-1');
      let impact2 = finalArray?.find((item) => item.tag === 'you impact 1-2');
      let impact3 = finalArray?.find((item) => item.tag === 'you impact 1-3');
      if (impact1) {
        impactArray.push(impact1);
      }
      if (impact2) {
        impactArray.push(impact2);
      }
      if (impact3) {
        impactArray.push(impact3);
      }
      console.log(array, 'ali');
      return impactArray;
    }
    return [];
  };

  const getImpactUnitValue = (item) => {
    let totalImpact = 0;
    item?.item?.actionImpacts?.nodes?.map(({ impact }) => {
      impact?.dataTags?.map((value) => {
        const tag = value.substr(value.length - 1);
        if (tag === '1') {
          if (impact?.impactUnitValue !== null) {
            totalImpact = totalImpact + parseInt(impact?.impactUnitValue);
          }
        }
      });
    });
    return countValue(totalImpact * item?.item?.userActions?.totalCount);
  };

  const getImpactDiscription = (item, getDiscripion) => {
    let discription = '';
    item?.item?.actionImpacts?.nodes?.map(({ impact }) => {
      impact?.dataTags?.map((value) => {
        if (value === 'you impact display' || value === 'you-impact-display') {
          discription =
            getDiscripion === 'discripion' ? impact?.description : impact?.richDescription;
        }
      });
    });
    return discription;
  };

  const getImpactIcon = (item) => {
    let icon = null;
    item?.item?.actionImpacts?.nodes?.map(({ impact }) => {
      impact?.dataTags?.map((value) => {
        if (value === 'you impact display' || value === 'you-impact-display') {
          icon = impact?.icon?.url;
        }
      });
    });
    return icon;
  };

  return (
    <View>
      <View style={styles.versionThreeGifView}>
        <Image
          style={{ height: '100%', width: '100%', borderRadius: 15 }}
          resizeMode="cover"
          source={require('../../../assets/images/Gif.gif')}
        />
      </View>
      <Text style={styles.versionThreeTitle}>
        {LanguageTranslation('YOUR_IMPACTS', language[0])}
      </Text>
      <Text style={styles.versionThreeDes}>
        {
          'Become a hero to the evironment around you. When you take action in the app, data about your impact will update below.'
        }
      </Text>
      <FlatList
        data={impactDataList || []}
        keyExtractor={(item) => item.id}
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        renderItem={(item) => (
          <View style={styles.impactView}>
            <Text style={styles.impactThemeText}>{'impacts Theme '}</Text>
            <View style={styles.impactHorizontalBorder} />
            <Text style={styles.impactUnitText}>{getImpactUnitValue(item)}</Text>
            <Text style={styles.impectDes}>{getImpactDiscription(item, 'discripion')}</Text>
            <View style={styles.impactHorizontalBorderOne} />
            <Text style={styles.KnowText}>{'Did you know?'}</Text>
            <View style={styles.impactRowView}>
              <Image
                source={
                  getImpactIcon(item)
                    ? { uri: getImpactIcon(item) }
                    : require('../../../assets/images/Frame.png')
                }
                style={styles.impactImg}
              />
              <Text style={styles.impactDes} numberOfLines={5}>
                {getImpactDiscription(item, 'richDescription')}
              </Text>
            </View>
            <View style={styles.impactHorizontalBorderTwo} />
          </View>
        )}
      />
      <View style={{ backgroundColor: Colors.warmNaturalType, marginTop: 40 }}>
        <CustomYouButton
          containerStyle={{ marginTop: 20 }}
          source={require('../../../assets/images/savedAction.png')}
          title={LanguageTranslation('saved_actions', language[0])}
          description={LanguageTranslation('SAVED_ACTIONS_SUBTITLE', language[0])}
          onPress={onPressSavedAction}
        />
        <CustomYouButton
          containerStyle={{
            marginTop: 39,
            marginBottom: 20,
            backgroundColor: Colors.secondrySkyGround,
          }}
          source={require('../../../assets/images/savedAction.png')}
          title={LanguageTranslation('ACTIONS_YOU_HAVE_TAKEN', language[0])}
          description={LanguageTranslation('ACTIONS_YOU_HAVE_TAKEN_SUBTITLE', language[0])}
          onPress={onPressAction}
        />
      </View>
      {/* <Button
        onPress={onPress}
        style={styles.versionThreeBtn}
        label={LanguageTranslation('BROWSE_PROGRAMS', language[0])}
      /> */}
    </View>
  );
};
export default VersionThreeCard;
