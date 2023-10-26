import Branch, { BranchEvent } from 'react-native-branch'

export default Branch;

export const callBranchWithoutVariable = async (stringName: string, customData?: any) => {
  const event = new BranchEvent(
    stringName,
    undefined,
    {
      customData
    },
  )
  await event.logEvent()
};
