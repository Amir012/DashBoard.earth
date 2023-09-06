import { analytics } from "services/analytics";

export const actionItemAnalytics = (
  parmalist: any,
  userId: any,
  email: any,
  Segment: any
) => {
  analytics.track("branch_account_created", {
    branch_link_title: parmalist["$marketing_title"] || "",
    branch_feature: parmalist["~feature"] || "",
    branch_channel: parmalist["~channel"] || "",
    branch_campaign: parmalist["~campaign"] || "",
    branch_tags: parmalist["~tags"] || "",
    branch_first_session: parmalist["+is_first_session"] ? true : false,
    referringUserID: parmalist["referringUserID"] || "",
  });
  Segment?.cio?.track(userId, {
    name: "branch_account_created",
    data: {
      branch_link_title: parmalist["$marketing_title"] || "",
      branch_feature: parmalist["~feature"] || "",
      branch_channel: parmalist["~channel"] || "",
      branch_campaign: parmalist["~campaign"] || "",
      branch_tags: parmalist["~tags"] || "",
      branch_first_session: parmalist["+is_first_session"] ? true : false,
      referringUserID: parmalist["referringUserID"] || "",
    },
  });
  analytics?.getPeople()?.set({
    branch_feature: parmalist["~feature"] || "",
    branch_channel: parmalist["~channel"] || "",
    branch_campaign: parmalist["~campaign"] || "",
    branch_tags: parmalist["~tags"] || "",
    referringUserID: parmalist["referringUserID"] || "",
  });
  Segment?.cio?.identify(userId, {
    email: email,
    branch_feature: parmalist["~feature"] || "",
    branch_channel: parmalist["~channel"] || "",
    branch_campaign: parmalist["~campaign"] || "",
    branch_tags: parmalist["~tags"] || "",
    referringUserID: parmalist["referringUserID"] || "",
  });
};

export const branchLinkFollowed = (
  parmalist: any,
  userId: any,
  email: any,
  Segment: any
) => {
  analytics.track("branch_link_followed", {
    branch_link_title: parmalist["$marketing_title"] || "",
    branch_feature: parmalist["~feature"] || "",
    branch_channel: parmalist["~channel"] || "",
    branch_campaign: parmalist["~campaign"] || "",
    branch_tags: parmalist["~tags"] || "",
    branch_first_session: parmalist["+is_first_session"] ? true : false,
    referringUserID: parmalist["referringUserID"] || "",
  });
  Segment?.cio?.track(userId, {
    name: "branch_link_followed",
    data: {
      branch_link_title: parmalist["$marketing_title"] || "",
      branch_feature: parmalist["~feature"] || "",
      branch_channel: parmalist["~channel"] || "",
      branch_campaign: parmalist["~campaign"] || "",
      branch_tags: parmalist["~tags"] || "",
      branch_first_session: parmalist["+is_first_session"] ? true : false,
      referringUserID: parmalist["referringUserID"] || "",
    },
  });
  if(parmalist["+is_first_session"]===true){
    analytics?.getPeople()?.set({
      branch_first_touch_channel:parmalist["~channel"] || "",
      branch_first_touch_feature:parmalist["~feature"] || "",
      branch_first_touch_campaign:parmalist["~channel"] || "",
      branch_last_touch_tags: parmalist["~tags"] || "",
      branch_first_session: parmalist["+is_first_session"] ? true : false,
      referringUserID: parmalist["referringUserID"] || "",
    });
    Segment?.cio?.identify(userId, {
      email: email,
      branch_first_touch_channel:parmalist["~channel"] || "",
      branch_first_touch_feature:parmalist["~feature"] || "",
      branch_first_touch_campaign:parmalist["~channel"] || "",
      branch_last_touch_tags: parmalist["~tags"],
      branch_first_session: parmalist["+is_first_session"] ? true : false,
      referringUserID: parmalist["referringUserID"] || "",
    });
  }
  else{
    analytics?.getPeople()?.set({
      branch_last_touch_feature: parmalist["~feature"] || "",
      branch_last_touch_channel: parmalist["~channel"] || "",
      branch_last_touch_campaign: parmalist["~campaign"] || "",
      branch_last_touch_tags: parmalist["~tags"] || "",
      branch_first_session: parmalist["+is_first_session"] ? true : false,
      referringUserID: parmalist["referringUserID"] || "",
    });
    Segment?.cio?.identify(userId, {
      email: email,
      branch_last_touch_feature: parmalist["~feature"] || "",
      branch_last_touch_channel: parmalist["~channel"] || "",
      branch_last_touch_campaign: parmalist["~campaign"] || "",
      branch_last_touch_tags: parmalist["~tags"] || "",
      branch_first_session: parmalist["+is_first_session"] ? true : false,
      referringUserID: parmalist["referringUserID"] || "",
    });
  }
  
};

export const branchLinkFollowedAnonymous = (parmalist: any, Segment: any) => {
  analytics.track("branch_link_followed", {
    branch_link_title: parmalist["$marketing_title"] || "",
    branch_feature: parmalist["~feature"] || "",
    branch_channel: parmalist["~channel"] || "",
    branch_campaign: parmalist["~campaign"] || "",
    branch_tags: parmalist["~tags"] || "",
    branch_first_session: parmalist["+is_first_session"] ? true : false,
    referringUserID: parmalist["referringUserID"] || "",
  });
  Segment?.cio?.trackAnonymous({
    name: "branch_link_followed",
    data: {
      branch_link_title: parmalist["$marketing_title"] || "",
      branch_feature: parmalist["~feature"] || "",
      branch_channel: parmalist["~channel"] || "",
      branch_campaign: parmalist["~campaign"] || "",
      branch_tags: parmalist["~tags"] || "",
      branch_first_session: parmalist["+is_first_session"] ? true : false,
      referringUserID: parmalist["referringUserID"] || "",
    },
  });
};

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
