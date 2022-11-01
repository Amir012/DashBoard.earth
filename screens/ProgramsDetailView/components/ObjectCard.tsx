import Colors from 'constants/Colors';
import React, { useState } from 'react';
import { View, Text, FlatList } from 'react-native';
import { useRecoilState } from 'recoil';
import { LanguageData } from 'services/state';
import { LanguageTranslation } from 'utils/LanguageData';
import { countValue } from '../ProgramRefectorFunction';
import { default as ProgressImage } from 'react-native-image-progress';
import { ActivityIndicator } from 'react-native-paper';
import { styles } from './styles';

interface Props {
  data?: any;
  ObjectImpact?: any;
  loading?: boolean
}
const ObjectCard: React.FC<Props> = ({ data, ObjectImpact, loading }) => {
  const language = useRecoilState(LanguageData);
  const [impactData, setImpactData] = useState([]);

  React.useEffect(() => {
    const arr: any = [];
    ObjectImpact?.objects?.nodes?.map((item: any) => arr.push(item));
    setImpactData(arr);
  }, [ObjectImpact]);

  const getImpactUnitValue = (impact: any) => {
    let DataArray: any = [];
    let count: number = 0;
    let imp;
    const data = impact?.type?.impactsByImpactObjectTypeId?.nodes?.find(({ dataTags }) =>
      dataTags?.find((item: any) => item === 'order-1')
    );
    const result = impactData?.filter((item) => item?.id === impact?.id);
    if (result) {
      result?.map((val) =>
        val?.userActions?.nodes?.map((vals: any) =>
          vals?.userActionItems?.nodes?.map((items: any) => DataArray?.push(items))
        )
      );
      DataArray.map(({ numeric }) => {
        if (numeric) {
          count = parseFloat(count) + parseFloat(numeric);
        }
      });
    }
    if (count) {
      imp = count * data?.impactUnitValue;
    } else {
      imp = data?.impactUnitValue;
    }
    return countValue(imp);
  };

  const getDescription = (impact: any) => {
    const data = impact?.type?.impactsByImpactObjectTypeId?.nodes?.find(({ dataTags }) =>
      dataTags?.find((item: any) => item === 'order-1')
    );
    if (data) {
      return data?.description;
    }
  };

  const getRichDescription = (impact: any) => {
    const data = impact?.type?.impactsByImpactObjectTypeId?.nodes?.find(({ dataTags }) =>
      dataTags?.find((item: any) => item === 'order-1')
    );
    if (data) {
      return data?.richDescription;
    }
  };

  return (
    <>
      <Text style={styles.objectTitle}>{LanguageTranslation('YOUR_PROJECTS', language[0])}</Text>
      <Text style={styles.objectSubHeading}>
        {LanguageTranslation('YOUR_PROJECTS_DESCRIPTION', language[0])}
      </Text>
      <FlatList
        bounces={false}
        scrollEnabled={false}
        showsVerticalScrollIndicator={false}
        data={data}
        renderItem={({ item }: any) => {
          return (
            <>
              <Text style={styles.objectDes}>
                {LanguageTranslation(item?.objectType, language[0]) || item?.objectType}
              </Text>
              <FlatList
                data={item?.nodes}
                showsVerticalScrollIndicator={false}
                renderItem={({ item }: any) => (
                  <View>
                    <View style={styles.objectContainer}>
                      <View style={styles.objectRow}>
                        <ProgressImage
                          renderIndicator={() => (
                            <ActivityIndicator color={Colors.warmNaturalType} />
                          )}
                          borderRadius={100}
                          style={styles.objectImg}
                          source={{ uri: item?.photo?.url }}
                        />
                        <View style={styles.objectView}>
                          <Text style={styles.objectName}>{item?.name}</Text>
                          {getImpactUnitValue(item) ? (
                            <>
                              <View style={styles.objectBorder}></View>
                              <View style={styles.objectSubRow}>
                                <Text style={styles.objectImpactUnitText}>
                                  {getImpactUnitValue(item)}
                                </Text>
                                <View style={styles.objectVerticalBorder}></View>
                                <Text numberOfLines={2} style={styles.objectImpactDes}>
                                  {getDescription(item)}
                                </Text>
                              </View>
                            </>
                          ) : (
                            <Text numberOfLines={2} style={styles.objectRichDes}>
                              {getRichDescription(item)}
                            </Text>
                          )}
                        </View>
                      </View>
                    </View>
                  </View>
                )}
              />
            </>
          );
        }}
        keyExtractor={(item: { id: string }) => item.id}
      />
    </>
  );
};
export default ObjectCard;
