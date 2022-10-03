import React, { useCallback, useEffect, useState } from 'react';
import {
  Text,
  View,
  Image,
  FlatList,
  TouchableOpacity,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';
import Markdown from 'react-native-markdown-renderer';
import { mdStyles, styles } from './styles';
import { LanguageTranslation } from 'utils/LanguageData';
import { useRecoilState } from 'recoil';
import { LanguageData } from 'services/state';
import { AntDesign } from '@expo/vector-icons';
import Arrow_Vector from 'assets/svg/arrow_vector.svg';
import CustomYouButton from './CustomYouButton';
import Colors from 'constants/Colors';
import { countValue } from 'screens/ProgramsDetailView/ProgramRefectorFunction';
import TitleText from 'components/TitleText';
import Typography from 'constants/Typography';
import ArrowRight from 'assets/svg/arrow-right-new.svg';
import VersionThreeCard from './versionThreeCard';

const YouImpactDetailScreen: React.FC<Props> = ({
  onPressSavedAction,
  onPressAction,
  impactData1_1,
  impactData1_2,
  impactData1_3,
  navigation,
  impactData,
}) => {
  const language = useRecoilState(LanguageData);
  const [impactDataList, setImpactDataList] = useState([]);
  const [flatlistIndex, setFlatlistIndex] = useState(0);
  const ref = React.useRef<FlatList>(null);

  useEffect(() => {
    setImpactDataList(impactData);
  }, [impactData]);

  const getImpactUnitValue = (item) => {
    let totalImpact = 0;
    item?.actionImpacts?.nodes?.map(({ impact }) => {
      impact?.dataTags?.map((value) => {
        const tag = value.substr(value.length - 1);
        if (tag === '1') {
          totalImpact = item?.countedUnitValue;
        }
      });
    });
    return countValue(totalImpact);
  };

  const getImpactUnitValue1_2 = (item) => {
    const checkTag = item?.tag?.substr(11, 1);
    let totalImpact = 0;
    impactData1_2?.map((item) => {
      item?.impact?.dataTags?.map((value) => {
        const tag = value.substr(value.length - 1);
        const compareTag = value?.substr(11, 1);
        if (tag === '2' && checkTag === compareTag) {
          if (item?.impact?.impactUnitValue !== null) {
            totalImpact =
              totalImpact +
              parseInt(item?.impact?.impactUnitValue) * item?.totalCount;
          }
        }
      });
    });
    return countValue(totalImpact);
  };

  const getImpactUnitValue1_3 = (item) => {
    const checkTag = item?.tag?.substr(11, 1);
    let totalImpact = 0;
    impactData1_3?.map((item) => {
      item?.impact?.dataTags?.map((value) => {
        const tag = value.substr(value.length - 1);
        const compareTag = value?.substr(11, 1);
        if (tag === '3' && checkTag === compareTag) {
          if (item?.impact?.impactUnitValue !== null) {
            totalImpact =
              totalImpact +
              parseInt(item?.impact?.impactUnitValue) * item?.totalCount;
          }
        }
      });
    });
    return countValue(totalImpact);
  };

  const getImpactDiscription1_ = (lastStr, item) => {
    const checkTag = item?.tag?.substr(11, 1);
    let discription = '';
    item?.actionImpacts?.nodes?.map(({ impact }) => {
      impact?.dataTags?.map((value) => {
        const tag = value.substr(value.length - 1);
        const compareTag = value?.substr(11, 1);
        if (tag === lastStr && checkTag === compareTag) {
          discription = impact?.description;
        }
      });
    });
    return discription;
  };

  const getImpactDiscription = (item, getDiscripion) => {
    let discription = '';
    item?.actionImpacts?.nodes?.map(({ impact }) => {
      impact?.dataTags?.map((value) => {
        const tag = value.substr(value.length - 4, value.length - 1);
        if (tag === 'text') {
          discription =
            getDiscripion === 'discription'
              ? impact?.description
              : impact?.richDescription;
        }
      });
    });
    return discription;
  };

  const getImpactType = (item) => {
    let impactType = '';
    item?.actionImpacts?.nodes?.map(({ impact }) => {
      impact?.dataTags?.map((value) => {
        const tag = value.substr(value.length - 4, value.length - 1);
        if (tag === 'text') {
          impactType = impact?.impactType;
        }
      });
    });
    return impactType;
  };

  const getIMpactTag1_1List = (item) => {
    const checkTag = item?.tag?.substr(11, 1);
    let array: any = [];
    impactData1_1?.map((item) => {
      item?.impact?.dataTags?.map((value) => {
        const tag = value.substr(value.length - 1);
        const compareTag = value?.substr(11, 1);
        if (tag === '1' && checkTag === compareTag) {
          const arrayExist = array?.find(
            (dataIs) => dataIs?.actionId === item?.actionId
          );
          const arrayIndex = array?.findIndex(
            (dataIs) => dataIs?.actionId === item?.actionId
          );
          if (!arrayExist) {
            array.push({
              ...item,
              impactUnitValue: item?.impact?.impactUnitValue,
            });
          } else if (arrayIndex >= 0) {
            array?.splice(arrayIndex, 1, {
              ...item,
              impactUnitValue:
                parseInt(item?.impact?.impactUnitValue) +
                parseInt(arrayExist?.impactUnitValue),
            });
          }
        }
      });
    });
    return array;
  };

  const setMoreInfofunc = (indexValue) => {
    if (impactData[indexValue].show === true) {
      impactData[indexValue].show = false;
    } else {
      impactData[indexValue].show = true;
      impactData?.map((datais, index) => {
        if (index !== indexValue) {
          impactData[index].show = false;
        }
      });
    }
    setImpactDataList([...impactData]);
  };

  const getColorForThirdIndex = (index) => {
    let ColorIs = Colors.waterGreen;
    let indexIs = index % 3;
    if (indexIs === 0 && index > 0) {
      ColorIs = Colors.lemonGround;
    }
    if (indexIs === 1) {
      ColorIs = Colors.waterGreen;
    }
    if (indexIs === 2 && index > 0) {
      ColorIs = Colors.secondrySkyGround;
    }
    return ColorIs;
  };

  const moveTonextIndex = () => {
    if (flatlistIndex < impactDataList?.length - 1) {
      ref.current?.scrollToIndex({
        index: flatlistIndex + 1,
        viewPosition: 0.4,
        animated: true,
      });
      setFlatlistIndex(flatlistIndex + 1);
    }
  };

  const onScroll = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const slideSize = event.nativeEvent.layoutMeasurement.width;
      const index = event.nativeEvent.contentOffset.x / slideSize;
      const roundIndex = Math.round(index);
      setFlatlistIndex(roundIndex);
    },
    []
  );

  return (
    <View>
      {impactDataList?.length > 0 ? (
        <View style={styles.versionThreeGifView}>
          <Image
            style={{ height: '100%', width: '100%', borderRadius: 15 }}
            resizeMode='contain'
            source={require('../../../assets/images/Gif.gif')}
          />
        </View>
      ) : null}
      {impactDataList?.length > 0 ? (
        <>
          <Text style={styles.versionThreeTitle}>
            {LanguageTranslation('YOUR_IMPACTS', language[0])}
          </Text>
          <Text style={styles.versionThreeTitle}>
            {LanguageTranslation('YOUR_IMPACT_TEXT', language[0])}
          </Text>
          <View style={{ flexDirection: 'row' }}>
            <FlatList
              ref={ref}
              onScroll={onScroll}
              data={impactDataList || []}
              horizontal={true}
              showsHorizontalScrollIndicator={false}
              renderItem={({ item, index }) => (
                <>
                  <View
                    style={[
                      styles.impactView,
                      {
                        height: !item?.show ? 390 : undefined,
                        backgroundColor: getColorForThirdIndex(index + 1),
                      },
                    ]}
                  >
                    <Text style={styles.impactThemeText}>
                      {getImpactType(item)}
                    </Text>
                    <View style={styles.impactHorizontalBorder} />
                    <Text style={styles.impactUnitText}>
                      {getImpactUnitValue(item)}
                    </Text>
                    <Text style={styles.impectDes}>
                      {getImpactDiscription(item, 'discription')}
                    </Text>
                    <View style={styles.impactHorizontalBorderOne} />
                    {getImpactUnitValue1_2(item) > 0 ||
                    getImpactUnitValue1_3(item) > 0 ? (
                      <View>
                        <Text style={styles.impactThemeText}>
                          {LanguageTranslation(
                            'THATS_EQUIVALENT_TO',
                            language[0]
                          )}
                        </Text>
                        <View style={styles.impactHorizontalBorderOne} />
                        <View style={styles.impactRowView}>
                          <View style={styles.BoxStyle}>
                            <TitleText
                              style={[
                                styles.impact1_2,
                                {
                                  fontSize:
                                    getImpactUnitValue1_2(item)?.length >= 5
                                      ? 24
                                      : 35,
                                },
                              ]}
                            >
                              {getImpactUnitValue1_2(item)}
                            </TitleText>
                            <TitleText
                              style={[styles.smallTextTilte, Typography.Label]}
                              numberOfLines={2}
                            >
                              {getImpactDiscription1_('2', item)}
                            </TitleText>
                          </View>
                          <View style={styles.impactVerticalBorderOne} />
                          <View style={styles.BoxStyle}>
                            <TitleText
                              style={[
                                styles.impact1_3,
                                {
                                  fontSize:
                                    getImpactUnitValue1_3(item)?.length >= 5
                                      ? 24
                                      : 35,
                                },
                              ]}
                            >
                              {getImpactUnitValue1_3(item)}
                            </TitleText>
                            <TitleText
                              style={[styles.smallTextTilte, Typography.Label]}
                              numberOfLines={2}
                            >
                              {getImpactDiscription1_('3', item)}
                            </TitleText>
                          </View>
                        </View>
                      </View>
                    ) : (
                      <VersionThreeCard
                        impactData={item}
                        styleProp={{
                          backgroundColor: getColorForThirdIndex(index + 1),
                        }}
                      />
                    )}
                    <View style={styles.impactHorizontalBorderTwo} />
                    <TouchableOpacity
                      onPress={() => setMoreInfofunc(index)}
                      style={{ flexDirection: 'row', justifyContent: 'center' }}
                    >
                      <Text style={styles.moreInfo}>
                        {LanguageTranslation('MORE_INFO', language[0])}
                      </Text>
                      {!item?.show ? (
                        <AntDesign
                          style={styles.dropdownIcon}
                          name='down'
                          size={20}
                        />
                      ) : (
                        <AntDesign
                          style={styles.dropdownIcon}
                          name='up'
                          size={20}
                        />
                      )}
                    </TouchableOpacity>
                    {item?.show ? (
                      <>
                        <Text style={styles.moreInfoDes}>
                          {LanguageTranslation(
                            'YOU_PAGE_IMPACT_MORE_INFO_TEXT',
                            language[0]
                          )}
                        </Text>
                        {getIMpactTag1_1List(item)?.map((item) => {
                          return (
                            <View>
                              <Text style={styles.actionName}>
                                {item?.actionTitle}
                              </Text>
                              <View style={styles.impactRowView1_1}>
                                <TitleText
                                  style={[
                                    styles.youImpact1_2,
                                    {
                                      fontSize:
                                        countValue(
                                          item?.impactUnitValue *
                                            item?.totalCount
                                        )?.length >= 5
                                          ? 24
                                          : 35,
                                    },
                                  ]}
                                >
                                  {countValue(
                                    item?.impactUnitValue * item?.totalCount
                                  )}
                                </TitleText>
                                <View style={styles.impactVerticalBorderOne} />
                                <TitleText
                                  style={[
                                    styles.smallTextTilte1_1,
                                    Typography.Label,
                                  ]}
                                  numberOfLines={2}
                                >
                                  {item?.impact?.description}
                                </TitleText>
                              </View>
                              <View style={styles.sourceImpact}>
                                <Arrow_Vector />
                                <Markdown style={mdStyles}>
                                  {item?.impact?.richDescription}
                                </Markdown>
                                {/* <Text
                                  style={[
                                    styles.sourceImpactTitile,
                                    Typography.Label,
                                  ]}
                                > */}
                                {/* </Text> */}
                              </View>
                              <View style={styles.impactHorizontalBorderOne} />
                            </View>
                          );
                        })}
                      </>
                    ) : null}
                  </View>
                </>
              )}
            />
            <View style={styles.arrow_impact}>
              <TouchableOpacity onPress={moveTonextIndex}>
                {flatlistIndex !== impactDataList?.length - 1 && <ArrowRight />}
              </TouchableOpacity>
            </View>
          </View>
        </>
      ) : null}
      <View
        style={{ backgroundColor: Colors.warmNaturalType, marginVertical: 40 }}
      >
        <CustomYouButton
          containerStyle={{ marginTop: 20 }}
          source={require('../../../assets/images/savedAction.png')}
          title={LanguageTranslation('saved_actions', language[0])}
          description={LanguageTranslation(
            'SAVED_ACTIONS_SUBTITLE',
            language[0]
          )}
          onPress={onPressSavedAction}
        />
        <CustomYouButton
          containerStyle={{
            marginTop: 39,
            backgroundColor: Colors.secondrySkyGround,
          }}
          source={require('../../../assets/images/savedAction.png')}
          title={LanguageTranslation('ACTIONS_YOU_HAVE_TAKEN', language[0])}
          description={LanguageTranslation(
            'ACTIONS_YOU_HAVE_TAKEN_SUBTITLE',
            language[0]
          )}
          onPress={onPressAction}
        />
      </View>
    </View>
  );
};
export default YouImpactDetailScreen;
