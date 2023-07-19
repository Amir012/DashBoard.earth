import React, { useState, useEffect, useRef } from 'react';
import {
    Text,
    FlatList,
    TextInput,
    View,
    TouchableOpacity,
    Keyboard
} from 'react-native';

const defaultItemValue = {
    neighborhood: '',
    id: 0
};

const Searchable_dropdown = (props, ref) => {
    const [item, setItem] = useState({});
    const [listItems, setListItems] = useState([]);
    const [focus, setFocus] = useState(false);

    const inputRef = useRef(null);

    useEffect(() => {
        if (ref) {
            if (typeof ref === 'function') {
                ref(inputRef.current);
            } else if (ref.hasOwnProperty('current')) {
                ref.current = inputRef.current;
            }
        }
    }, [ref]);

    useEffect(() => {
        const listItems = props.items;
        const defaultIndex = props.defaultIndex;
        if (defaultIndex && listItems.length > defaultIndex) {
            setListItems(listItems);
            setItem(listItems[defaultIndex]);
        } else {
            setListItems(listItems);
        }
    }, [props.items, props.defaultIndex]);

    const searchedItems = (searchedText) => {
        let setSort = props.setSort;
        if (!setSort && typeof setSort !== 'function') {
            setSort = (item, searchedText) => {
                return item.neighborhood.toLowerCase().indexOf(searchedText.toLowerCase()) > -1;
            };
        }
        const ac = props.items.filter((item) => {
            return setSort(item, searchedText);
        });
        const newItem = {
            id: -1,
            neighborhood: searchedText
        };
        setListItems(ac);
        setItem(newItem);

        const onTextChange =
            props.onTextChange ||
            props.textInputProps.onTextChange ||
            props.onChangeText ||
            props.textInputProps.onChangeText;

        if (onTextChange && typeof onTextChange === 'function') {
            setTimeout(() => {
                onTextChange(searchedText);
            }, 0);
        }
    };

    const renderItems = (item, index) => {
        if (props.multi && props.selectedItems && props.selectedItems.length > 0) {
            const isSelected = props.selectedItems.find((sitem) => sitem.id === item.id);

            return (
                <TouchableOpacity
                    style={{ ...props.itemStyle, flex: 1, flexDirection: 'row' }}
                    onPress={() => {
                        if (isSelected) {
                            setTimeout(() => {
                                props.onRemoveItem(item, index);
                            }, 0);
                        } else {
                            setItem(item);
                            setTimeout(() => {
                                props.onItemSelect(item);
                            }, 0);
                        }
                    }}
                >
                    <View style={{ flex: 0.9, flexDirection: 'row', alignItems: 'flex-start' }}>
                        <Text>{item.neighborhood}</Text>
                    </View>
                    {isSelected && (
                        <View style={{ flex: 0.1, flexDirection: 'row', alignItems: 'flex-end' }}>
                            <TouchableOpacity
                                onPress={() => setTimeout(() => props.onRemoveItem(item, index), 0)}
                                style={{
                                    backgroundColor: '#f16d6b',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    width: 25,
                                    height: 25,
                                    borderRadius: 100,
                                    marginLeft: 10
                                }}
                            >
                                <Text>X</Text>
                            </TouchableOpacity>
                        </View>
                    )}
                </TouchableOpacity>
            );
        } else {
            return (
                <TouchableOpacity
                    style={{ ...props.itemStyle }}
                    onPress={() => {
                        setItem(item);
                        setFocus(false);
                        Keyboard.dismiss();

                        setTimeout(() => {
                            props.onItemSelect(item);
                            if (props.resetValue) {
                                setFocus(true);
                                setItem(defaultItemValue);
                                inputRef.current.focus();
                            }
                        }, 0);
                    }}
                >
                    {props.selectedItems && props.selectedItems.length > 0 && props.selectedItems.find((x) => x.id === item.id) ? (
                        <Text style={{ ...props.itemTextStyle }}>{item.neighborhood}</Text>
                    ) : (
                        <Text style={{ ...props.itemTextStyle }}>{item.neighborhood}</Text>
                    )}
                </TouchableOpacity>
            );
        }
    };

    const renderTextInput = () => {
        const textInputProps = { ...props.textInputProps };
        const oldSupport = [
            { key: 'ref', val: inputRef },
            { key: 'onTextChange', val: (text) => searchedItems(text) },
            { key: 'underlineColorAndroid', val: props.underlineColorAndroid },
            {
                key: 'onFocus',
                val: () => {
                    props.onFocus && props.onFocus();
                    setFocus(true);
                    setItem(defaultItemValue);
                    setListItems(props.items);
                }
            },
            {
                key: 'onBlur',
                val: () => {
                    props.onBlur && props.onBlur();
                    setFocus(false);
                    setItem(props.selectedItems);
                }
            },
            {
                key: 'value',
                val: item ? item.neighborhood : ''
            },
            {
                key: 'style',
                val: { ...props.textInputStyle }
            },
            {
                key: 'placeholderTextColor',
                val: props.placeholderTextColor
            },
            {
                key: 'placeholder',
                val: props.placeholder
            }
        ];

        oldSupport.forEach((kv) => {
            if (!Object.keys(textInputProps).includes(kv.key)) {
                if (kv.key === 'onTextChange' || kv.key === 'onChangeText') {
                    textInputProps['onChangeText'] = kv.val;
                } else {
                    textInputProps[kv.key] = kv.val;
                }
            } else {
                if (kv.key === 'onTextChange' || kv.key === 'onChangeText') {
                    textInputProps['onChangeText'] = kv.val;
                }
            }
        });

        const inputRef = React.useRef(null);

        return (
            <TextInput
                {...textInputProps}
                onBlur={(e) => {
                    if (props.onBlur) {
                        props.onBlur(e);
                    }
                    if (props.textInputProps && props.textInputProps.onBlur) {
                        props.textInputProps.onBlur(e);
                    }
                    setFocus(false);
                    setItem(props.selectedItems);
                }}
            />
        );
    };

    const renderFlatList = () => {
        if (focus) {
            const flatListPorps = { ...props.listProps };
            const oldSupport = [
                { key: 'keyboardShouldPersistTaps', val: 'always' },
                { key: 'nestedScrollEnabled', val: false },
                { key: 'style', val: { ...props.itemsContainerStyle } },
                { key: 'data', val: listItems },
                { key: 'keyExtractor', val: (item, index) => index.toString() },
                { key: 'renderItem', val: ({ item, index }) => renderItems(item, index) }
            ];

            oldSupport.forEach((kv) => {
                if (!Object.keys(flatListPorps).includes(kv.key)) {
                    flatListPorps[kv.key] = kv.val;
                } else {
                    if (kv.key === 'style') {
                        flatListPorps['style'] = kv.val;
                    }
                }
            });

            return <FlatList nestedScrollEnabled={true} {...flatListPorps} />;
        }
    };

    const renderSelectedItems = () => {
        let items = props.selectedItems || [];
        if (items !== undefined && items.length > 0 && props.chip && props.multi) {
            return (
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', paddingBottom: 10, marginTop: 5 }}>
                    {items.map((item, index) => {
                        return (
                            <View
                                key={index}
                                style={{
                                    width: item.neighborhood.length * 8 + 60,
                                    justifyContent: 'center',
                                    flex: 0,
                                    backgroundColor: '#eee',
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    margin: 5,
                                    padding: 8,
                                    borderRadius: 15
                                }}
                            >
                                <Text style={{ color: '#555' }}>{item.neighborhood}</Text>
                                <TouchableOpacity
                                    onPress={() => setTimeout(() => props.onRemoveItem(item, index), 0)}
                                    style={{
                                        backgroundColor: '#f16d6b',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        width: 25,
                                        height: 25,
                                        borderRadius: 100,
                                        marginLeft: 10
                                    }}
                                >
                                    <Text>X</Text>
                                </TouchableOpacity>
                            </View>
                        );
                    })}
                </View>
            );
        }
    };

    return (
        <View keyboardShouldPersist="always" style={{ ...props.containerStyle }}>
            {renderSelectedItems()}
            {renderTextInput()}
            {renderFlatList()}
        </View>
    );
};

export default Searchable_dropdown;
