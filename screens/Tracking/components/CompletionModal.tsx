import React from "react";
import { LanguageTranslation } from "utils/LanguageData";
import { LanguageData } from "services/state";
import { useRecoilValue } from "recoil";
import CompostImpactModal from "components/CompostImpactModal";

interface Props {
    loggedInUserId?: any;
    closeEWasteModal?:()=>void;
    EWasteActionCompletion?:any;
    meTabModal?:any;
    handleCompostModal?:()=>void;
    handlePlantBasedModal?:()=>void;
    handleTransitModal?:()=>void;
    loading?:boolean;
    PlantBasedCompleteion?:boolean;
    TransitCompleteion?:boolean;
    OHMModal?:any;
  }
  
const CompleteionModal: React.FC<Props> = ({ handleTransitModal,loggedInUserId,loading,TransitCompleteion, closeEWasteModal, handlePlantBasedModal, EWasteActionCompletion, meTabModal,PlantBasedCompleteion, handleCompostModal,OHMModal }) => {
    const language = useRecoilValue(LanguageData);
    return (
    <>
      {EWasteActionCompletion &&
      <CompostImpactModal
        loading={loading}
        hide={closeEWasteModal}
        isVisible={EWasteActionCompletion}
        onButtonPress={() => {
          closeEWasteModal();
        }}
        userId={loggedInUserId}
        header={LanguageTranslation("EWASTE_NICE_WORK", language)}
        description={LanguageTranslation("EWASTE_NICE_WORK_BODY", language)}
        buttonText={LanguageTranslation("EWASTE_NICE_WORK_CTA", language)}
        streakText={LanguageTranslation("MVP_STREAK_COUNTER", language)}
        rewardText={LanguageTranslation("EWASTE_SPROUT_VALUE", language)}
        eWasteCompleteion={EWasteActionCompletion}
      />}
      {meTabModal&&<CompostImpactModal
        hide={(value)=>{
            handleCompostModal(value)
        }}
        isVisible={meTabModal}
        onButtonPress={(value) => {
          handleCompostModal(value);
        }}
        userId={loggedInUserId}
        shareText={LanguageTranslation("MVP_IMPACT_SHARE", language)}
        header={LanguageTranslation("REWARDS_SHEET_HEADER", language)}
        description={LanguageTranslation("REWARDS_SHEET_BODY", language)}
        buttonText={LanguageTranslation("REWARDS_SHEET_CTA", language)}
        streakText={LanguageTranslation("MVP_STREAK_COUNTER", language)}
        rewardText={LanguageTranslation("COMPOST_SPROUT_VALUE", language)}
      />}
      {OHMModal&&<CompostImpactModal
      loading={loading}
        hide={closeEWasteModal}
        isVisible={OHMModal}
        onButtonPress={() => {
          closeEWasteModal();
        }}
        userId={loggedInUserId}
        header={LanguageTranslation("OHM_NICE_WORK", language)}
        description={LanguageTranslation("OHM_NICE_WORK_BODY", language)}
        buttonText={LanguageTranslation("OHM_NICE_WORK_CTA", language)}
        rewardText={LanguageTranslation("OHM_SPROUT_VALUE", language)+"\t"+LanguageTranslation("REWARD_SPROUT", language)}
        eWasteCompleteion={OHMModal}
      />}
      {PlantBasedCompleteion&&<CompostImpactModal
        hide={handlePlantBasedModal}
        isVisible={PlantBasedCompleteion}
        onButtonPress={()=>{handlePlantBasedModal()}}
        userId={loggedInUserId}
        PlantBaseStyle={true}
        header={LanguageTranslation("PLANTBASED_SHEET_HEADER", language)}
        description={LanguageTranslation("PLANTBASED_SHEET_BODY", language)}
        buttonText={LanguageTranslation("PLANTBASED_SHEET_CTA", language)}
        streakText={LanguageTranslation("PLANTBASED_SHEET_STREAK_COUNTER", language)}
        rewardText={LanguageTranslation("PLANTBASED_SPROUT_VALUE", language)+" "+LanguageTranslation("REWARD_SPROUT", language)}
        ShareButton={PlantBasedCompleteion}
      />}
      {TransitCompleteion&&<CompostImpactModal
        hide={handleTransitModal}
        isVisible={TransitCompleteion}
        onButtonPress={()=>{handleTransitModal()}}
        userId={loggedInUserId}
        PlantBaseStyle={true}
        header={LanguageTranslation("TRANSIT_SHEET_HEADER", language)}
        description={LanguageTranslation("TRANSIT_SHEET_BODY", language)}
        buttonText={LanguageTranslation("TRANSIT_SHEET_CTA", language)}
        streakText={LanguageTranslation("TRANSIT_SHEET_STREAK_COUNTER", language)}
        rewardText={LanguageTranslation("TRANSIT_SPROUT_VALUE", language)+" "+LanguageTranslation("REWARD_SPROUT", language)}
        ShareButton={TransitCompleteion}
      />}
    </>
  );
};

export default CompleteionModal;
