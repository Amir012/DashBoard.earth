import { Image, ScrollView, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import * as React from 'react';
import Arrow from '../../assets/images/arrow.png';
import Colors from 'constants/Colors';
import Typography from 'constants/Typography';

const ImpactTabItem = ({ showDetail, AllUsers, treesCount, totalCount, item }) => {
  return (
    <ScrollView showsVerticalScrollIndicator={false} alwaysBounceVertical={false}>
      <TouchableOpacity onPress={() => showDetail(item?.id, AllUsers)}>
        <View style={styles.container}>
          <View
            style={{ justifyContent: 'space-between', flexDirection: 'row', alignItems: 'center' }}
          >
            {AllUsers ? (
              <Text style={[styles.actionItems, Typography.HeadingMedium]}>
                Your Community’s {totalCount} trees :
              </Text>
            ) : (
              <Text style={[styles.actionItems, Typography.HeadingMedium]}>
                Your {treesCount > 1 ? `${treesCount} trees` : `tree`}:
              </Text>
            )}
            <Image source={Arrow} width={50} height={50} />
          </View>

          <Text numberOfLines={2} style={[styles.textStyles, Typography.Label]}>
            {item?.name}
          </Text>

          <Text style={[styles.unitStyles, Typography.HeadingMedium]}>
            {AllUsers === true
              ? `${(item.impactUnitValue * totalCount).toFixed(2)} ${item.impactUnit?.name} ${
                  item.perUnit?.name
                }`
              : `${(item.impactUnitValue * treesCount).toFixed(2)} ${item.impactUnit?.name} ${
                  item.perUnit?.name
                }`}
          </Text>
        </View>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    marginTop: 24,
    padding: 16,
    backgroundColor: Colors.lowContrastGround800,
    borderRadius: 16,
    width: '100%',
  },
  unitStyles: {
    top: 10,
    color: Colors.warmNaturalType,
  },
  textStyles: {
    color: Colors.touchResponsiveItems,
  },
  actionItems: {
    paddingBottom: 8,
    color: Colors.lightGround400,
  },
});

export { ImpactTabItem };
