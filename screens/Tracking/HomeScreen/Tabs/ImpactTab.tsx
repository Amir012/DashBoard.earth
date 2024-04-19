import React, { useEffect, useState } from "react";

import CompostActionModal from "components/CompostActionModal";
import { View } from "react-native";

import { useImpacts } from "context/ImpactProvider";
import { UserImpact } from "modules/Objects/types";
import { ImpactCard } from "../components/ImpactCard";

const ImpactTab: React.FC = () => {
  const [ActionModal, setActionModal] = useState(false);
  const [selectedImpact, setSelectedImpact] = useState<UserImpact>();
  const { getUserImpacts, impacts } = useImpacts();

  useEffect(() => {
    getUserImpacts();
  }, [getUserImpacts]);

  return (
    <View>
      {impacts?.map((impact) => {
        if (impact?.image?.url != null) {
          return (
            <ImpactCard
              setActionModal={setActionModal}
              setSelectedImpact={setSelectedImpact}
              impact={impact}
              key={impact.id}
            />
          );
        }
        return null;
      })}
      <CompostActionModal
        hide={() => setActionModal(false)}
        isVisible={ActionModal}
        data={selectedImpact}
        onButtonPress={(value: any) => {
          setActionModal(false);
        }}
      />
    </View>
  );
};

export default ImpactTab;
