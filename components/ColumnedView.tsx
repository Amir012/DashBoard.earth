import React from "react";
import {
    StyleSheet,
    View,
} from "react-native";

interface Props {
    data?: any[];
    numColumns: number;
    renderItem: (item: any) => JSX.Element;
}

const ColumnedView = ({ data, numColumns, renderItem }: Props) => {
    const renderRow = (rowItems: any[], key: string) => (
        <View style={styles.row} key={key}>
            {rowItems.map((item) => (
                renderItem(item)
            ))}
        </View>
    );

    const renderColumns = (numberOfColumns: number, dataItems?: any[]) => {
        if (!dataItems) {
            return null;
        }

        const columns = [];
        for (let i = 0; i < dataItems.length; i += numberOfColumns) {
            const rowItems = dataItems.slice(i, i + numberOfColumns);
            columns.push(renderRow(rowItems, `item-${i}`));
        }
        return columns;
    };

    return <View style={styles.container}>{renderColumns(numColumns, data)}</View>;
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'column',
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'flex-start',
        marginBottom: 8,
    },
});

export default ColumnedView;