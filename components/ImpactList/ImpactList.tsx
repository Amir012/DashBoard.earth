import { View, FlatList } from 'react-native';
import * as React from 'react';
import { ImpactEmptyItem } from '../ImpactEmptyItem';
import { ImpactTabItem } from '../ImpactTabItem';
import Colors from 'constants/Colors';
import { ActivityIndicator } from 'react-native-paper';

const AllUsersImpact = ({
  showDetail,
  loading,
  AllUsers,
  treesCount,
  totalCount,
  navigation,
  data,
}) => {
  return (
    <>
      {loading === false ? (
        <FlatList
          data={data || []}
          keyExtractor={(item) => item.id}
          renderItem={(item) => (
            <ImpactTabItem
              AllUsers={AllUsers}
              treesCount={treesCount}
              totalCount={totalCount}
              data={data}
              showDetail={showDetail}
              {...item}
            />
          )}
          ListEmptyComponent={<ImpactEmptyItem navigation={navigation} />}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <View style={{ flex: 1, justifyContent: 'center' }}>
          <ActivityIndicator color={Colors.touchResponsiveItems} size="small" />
        </View>
      )}
    </>
  );
};

export default AllUsersImpact;
