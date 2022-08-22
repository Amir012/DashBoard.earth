export const recuringCareActionFunction = (objectTypeData,TreesData,trackId, trackIndex) => {
  let data={};
  let indexNew = trackIndex;
  TreesData?.tracks?.nodes?.map((item, index)=> {
    if(item?.id === trackId) {
      indexNew = index;
    }});
  if (TreesData?.tracks?.nodes[indexNew]?.objects?.totalCount > 0) {
    const indexValue = indexNew;
    let uniqueObjectsId = [];
    let emptyObject = {};
    let actionsArray = [];
    objectTypeData?.map((objectType)=>{
      TreesData?.tracks?.nodes[indexValue]?.objects?.nodes?.map((item) => 
      {
        if(item.id && item?.type?.name === objectType?.name){
          emptyObject = {
            id: item?.id,
            objectType: objectType?.name
          }
          uniqueObjectsId.push(emptyObject)
        }
      });
      const TreeTrackAction = TreesData?.tracks?.nodes[indexValue]?.objects?.nodes?.find((item)=> item?.type?.name === objectType?.name);
      TreeTrackAction?.type?.tracks?.nodes[0]?.trackActions?.nodes?.map((item) => actionsArray.push({ ...item?.action,createdAt:TreeTrackAction?.createdAt, objectType: objectType?.name, tag: 'care-action' }));
    });
    data = {
      uniqueObjectsId,
      TreeObjectId: TreesData?.tracks?.nodes[indexValue]?.objects?.nodes[indexValue]?.id,
      actionsArray: [...actionsArray]
    }
  }
  return data;
};