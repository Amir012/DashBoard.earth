import * as React from "react";
import ProgramActionCard from "./ProgramActionCard";
interface Props {
  onPressEvent?: any;
  EventData?: any;
}
const ImpactActionCard: React.FC<Props> = ({
  onPressEvent,
  EventData
}) => {

  return (
    <ProgramActionCard
      containerStyle={{ width: 273, marginHorizontal: 8 }}
      action={EventData}
      event={true}
      onPress={onPressEvent}
    />
  );
};
export default ImpactActionCard;
