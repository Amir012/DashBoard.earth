export const myPathMatureTreeRecuringCA = (objectTypeData, TreesData) => {
    let data = {};
    let filteredData = [];
    let actionsArray = [];
    let uniqueObjIds = [];
    let uniqueObjIds2 = [];
    objectTypeData?.map((objectName) => {
        const TreeTrackAction = TreesData?.track?.objects?.nodes?.find((item) => item?.type?.name === objectName?.name);
        TreesData?.track?.objects?.nodes?.map((objectData) => {
            if (objectData?.type?.name === objectName?.name) {
                objectData?.objectAttributes?.nodes?.map((attributeData) => {
                    objectData?.type?.objectTypeAttributes?.nodes?.map((item) => {
                        if (item?.name === attributeData?.objectTypeAttribute?.name) {
                            item?.objectTypeValuesByAttrId?.nodes?.map((objectTypeValuesByAttrIdData) => {
                                if (objectTypeValuesByAttrIdData?.name === attributeData?.text) {
                                    if (objectTypeValuesByAttrIdData?.objectTypeValueTracks?.nodes?.length > 0) {
                                        objectTypeValuesByAttrIdData?.objectTypeValueTracks?.nodes?.map((objectAttrData) => {
                                            if (objectAttrData?.track?.ownerId === TreesData?.ownerId) {
                                                objectAttrData?.track?.trackActions?.nodes?.map((trackActionData) => {
                                                    uniqueObjIds = [];
                                                    const treeMutationExist = actionsArray?.find((actionId) => actionId?.id === trackActionData?.action?.id)
                                                    const treeMutationExistindex = actionsArray?.findIndex((actionId) => actionId?.id === trackActionData?.action?.id)
                                                    const idAlreadyExist = treeMutationExist?.uniqueIds?.find((objectIdIs) => objectIdIs?.id === objectData?.id);
                                                    let emptyObject = [{
                                                        id: objectData?.id,
                                                        objectType: objectName?.name
                                                    }]
                                                    if (!idAlreadyExist) {
                                                        uniqueObjIds2 = treeMutationExist?.uniqueIds ? treeMutationExist?.uniqueIds : [];
                                                        uniqueObjIds = [...uniqueObjIds2, ...emptyObject]
                                                    }
                                                    if (!treeMutationExist) {
                                                        actionsArray.push({ ...trackActionData?.action, uniqueIds: uniqueObjIds, createdAt: TreeTrackAction?.createdAt, objectType: objectName?.name, treetype: "tree", tag: 'care-action' });
                                                    } else {
                                                        if (treeMutationExistindex >= 0) {
                                                            actionsArray?.splice(treeMutationExistindex, 1, { ...trackActionData?.action, uniqueIds: uniqueObjIds, createdAt: TreeTrackAction?.createdAt, objectType: objectName?.name, treetype: "tree", tag: 'care-action' });
                                                        }
                                                    }
                                                })
                                            }
                                        })
                                    } else {
                                        objectData?.type?.tracks?.nodes?.map((trackData) => {
                                            if (trackData?.ownerId === TreesData?.ownerId) {
                                                trackData?.trackActions?.nodes?.map((trackActionData) => {
                                                    // console.log(trackActionData?.action?.localeStrings?.title)
                                                    const treeMutationExist = actionsArray?.find((actionId) => actionId?.id === trackActionData?.action?.id)
                                                    const treeMutationExistindex = actionsArray?.findIndex((actionId) => actionId?.id === trackActionData?.action?.id)
                                                    const idAlreadyExist = treeMutationExist?.uniqueIds?.find((objectIdIs) => objectIdIs?.id === objectData?.id);
                                                    let emptyObject = [{
                                                        id: objectData?.id,
                                                        objectType: objectName?.name
                                                    }]
                                                    // console.log(idAlreadyExist)
                                                    if (!idAlreadyExist) {
                                                        uniqueObjIds2 = treeMutationExist?.uniqueIds ? treeMutationExist?.uniqueIds : [];
                                                        uniqueObjIds = [...uniqueObjIds2, ...emptyObject]
                                                    }
                                                    if (!treeMutationExist) {
                                                        actionsArray.push({ ...trackActionData?.action, uniqueIds: uniqueObjIds, createdAt: TreeTrackAction?.createdAt, objectType: objectName?.name, treetype: "tree", tag: 'care-action' });
                                                    } else {
                                                        if (treeMutationExistindex >= 0) {
                                                            actionsArray?.splice(treeMutationExistindex, 1, { ...trackActionData?.action, uniqueIds: uniqueObjIds, createdAt: TreeTrackAction?.createdAt, objectType: objectName?.name, treetype: "tree", tag: 'care-action' });
                                                        }
                                                    }
                                                })
                                            }
                                        })
                                    }
                                }
                            })
                        }
                    })
                })
            }
        })
    });
    data = {
        matureActionsArray: [...actionsArray]
    }
    return data;
};