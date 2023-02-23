import { useSegment } from "hooks/useSegment";
import { analytics } from "services/analytics";

export const actionItemAnalytics = (parmalist:any, userId:any, email:any) => {
    const { Segment } = useSegment();
    if(parmalist["+is_first_session"] === true){
      analytics?.getPeople()?.set({
        branch_feature: parmalist["~feature"],
        branch_channel: parmalist["~channel"],
        branch_campaign: parmalist["~campaign"],
        branch_tags: parmalist["~tags"]
      });
      Segment?.cio?.identify(userId, {
        email: email,
        branch_feature: parmalist["~feature"],
        branch_channel: parmalist["~channel"],
        branch_campaign: parmalist["~campaign"],
        branch_tags: parmalist["~tags"]
      });
    }
    analytics.track("branch_account_created", {
      branch_link_title: parmalist["$marketing"],
      branch_feature: parmalist["~feature"],
      branch_channel: parmalist["~channel"],
      branch_campaign: parmalist["~campaign"],
      branch_tags: parmalist["~tags"],
      branch_first_session: parmalist["+is_first_session"]
    });
    Segment?.cio?.track(userId, {
      name: "branch_account_created",
      data: {
        branch_link_title: parmalist["$marketing"],
        branch_feature: parmalist["~feature"],
        branch_channel: parmalist["~channel"],
        branch_campaign: parmalist["~campaign"],
        branch_tags: parmalist["~tags"],
        branch_first_session: parmalist["+is_first_session"]
      },
    });
  }

  // alert(
      //   "~channel : " +
      //     ParamsList["~channel"] +
      //     "\n" +
      //     "~feature : " +
      //     ParamsList["~feature"] +
      //     "\n" +
      //     "~tags : " +
      //     ParamsList["~tags"] +
      //     "\n" +
      //     "~campaign : " +
      //     ParamsList["~campaign"] +
      //     "\n" +
      //     "~creation_source : " +
      //     ParamsList["~creation_source"] +
      //     "\n" +
      //     "~referring_link : " +
      //     ParamsList["~referring_link"] +
      //     "\n" +
      //     "+is_first_session : " +
      //     ParamsList["+is_first_session"] +
      //     "\n" +
      //     "+clicked_branch_link : " +
      //     ParamsList["+clicked_branch_link"] +
      //     "\n" +
      //     "~id : " +
      //     ParamsList["~id"] +
      //     "\n" +
      //     "+referrer : " +
      //     ParamsList["+referrer"] +
      //     "\n\n" +
      //     JSON.stringify(ParamsList)
      // );