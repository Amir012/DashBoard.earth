/* eslint-disable */
import * as types from './graphql';
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 */
const documents = {
    "\n  mutation CompleteUserActionItem(\n    $userActionItemId: String\n    $complete: Boolean\n    $file: Upload\n  ) {\n    upsertUserActionAndActionItem(\n      userActionItemInput: {\n        id: $userActionItemId\n        complete: $complete\n        imageUpload: $file\n      }\n    ) {\n      id\n      actionId\n      userId\n      trackId\n      ownerId\n      complete\n      rejected\n      verified\n      createdBy\n      createdAt\n      userActionItems {\n        id\n        actionItemId\n        userActionId\n        image\n        data\n        location\n        complete\n      }\n    }\n  }\n": types.CompleteUserActionItemDocument,
    "\n  mutation CreateUserActionCompost(\n    $trackId: String\n    $userId: String\n    $actionId: String\n  ) {\n    upsertUserActionAndActionItem(\n      userActionInput: {\n        trackId: $trackId\n        userId: $userId\n        actionId: $actionId\n        complete: false\n      }\n    ) {\n      id\n      userId\n      trackId\n      actionId\n      complete\n      actionCompleteDate\n      userActionItems {\n        id\n        userActionId\n        actionItemId\n        complete\n      }\n    }\n  }\n": types.CreateUserActionCompostDocument,
    "\n  mutation CreateUserAction(\n    $trackId: String\n    $userId: String\n    $actionId: String\n    $complete: Boolean\n    $actionCompleteDate: String\n  ) {\n    upsertUserActionAndActionItem(\n      userActionInput: {\n        trackId: $trackId\n        userId: $userId\n        actionId: $actionId\n        complete: $complete\n        actionCompleteDate: $actionCompleteDate\n      }\n    ) {\n      id\n      userId\n      trackId\n      actionId\n      complete\n      actionCompleteDate\n      progressImage\n      userActionItems {\n        id\n        userActionId\n        actionItemId\n        complete\n      }\n    }\n  }\n": types.CreateUserActionDocument,
    "\n  mutation UpdateUserActionCompost(\n    $userActionId: String\n    $actionCompleteDate: String\n    $complete: Boolean\n  ) {\n    upsertUserActionAndActionItem(\n      userActionInput: {\n        id: $userActionId\n        actionCompleteDate: $actionCompleteDate\n        complete: $complete\n      }\n    ) {\n      id\n      userId\n      trackId\n      actionId\n      complete\n      actionCompleteDate\n      userActionItems {\n        id\n        userActionId\n        actionItemId\n        complete\n      }\n    }\n  }\n": types.UpdateUserActionCompostDocument,
    "\n  mutation CompleteUserActionCompost(\n    $userActionId: String\n    $actionCompleteDate: String\n    $complete: Boolean\n  ) {\n    upsertUserActionAndActionItem(\n      userActionInput: {\n        id: $userActionId\n        actionCompleteDate: $actionCompleteDate\n        complete: $complete\n      }\n      isCompostMVP: true\n    ) {\n      id\n      userId\n      trackId\n      actionId\n      complete\n      actionCompleteDate\n      userActionItems {\n        id\n        userActionId\n        actionItemId\n        complete\n      }\n    }\n  }\n": types.CompleteUserActionCompostDocument,
    "\n  mutation incrementStreak {\n    incrementStreak {\n      streak\n      streakUpdatedAt\n    }\n  }\n": types.IncrementStreakDocument,
    "\n  mutation fetchStreak {\n    fetchStreak {\n      streak\n      streakUpdatedAt\n    }\n  }\n": types.FetchStreakDocument,
    "\n  query getCurrentActionWeek {\n    getCurrentActionWeek {\n      id\n      userId\n      actionId\n      trackId\n      actionWeeks\n      lastActionCompletionWeek\n      neighbourhood\n      state\n      createdAt\n      updatedAt\n      createdBy\n      updatedBy\n      ownerId\n      user {\n        displayName\n        profilePicture\n      }\n    }\n  }\n": types.GetCurrentActionWeekDocument,
    "\n  query ActionDetails {\n    getActionDetails {\n      id\n      name\n      title\n      dataTags\n      isRecurring\n      trackId\n      trackOrder\n      rewardAmount\n      onBoardingCompleted\n      actionCompleted\n      callToAction\n      completedActionText\n      userActions {\n        id\n        complete\n        actionCompleteDate\n        userActionItems {\n          id\n        }\n      }\n      localeString {\n        name\n        title\n        rewardAmountText\n      }\n    }\n  }\n": types.ActionDetailsDocument,
    "\n  mutation forgotPasswordMutation($email: String!) {\n    forgotPassword(email: $email)\n  }\n": types.ForgotPasswordMutationDocument,
    "\n  mutation CreateNewBackendUser(\n    $displayName: String!\n    $userId: String!\n    $userSettingId: String!\n    $lastName: String!\n    $firstName: String!\n    $zip: Int!\n  ) {\n    createUpdateUserDetails(\n      userInput: { id: $userId, displayName: $displayName }\n      userSettingInput: {\n        id: $userSettingId\n        userId: $userId\n        firstName: $firstName\n        lastName: $lastName\n        zip: $zip\n      }\n    ) {\n      id\n      username\n      displayName\n      profilePicture\n      searchTsv\n      type\n      createdAt\n      updatedAt\n      dataTags\n      isAnonymousUser\n      createdAt\n      updatedAt\n      userSetting {\n        zip\n      }\n    }\n  }\n": types.CreateNewBackendUserDocument,
    "\n  query GetUserProgressDetail {\n    getUserProgressDetail {\n      description\n      displayName\n      sproutCount\n      socialProof {\n        detail\n        profilePicture\n        userName\n      }\n      progressImage\n      progressPercentage\n      streakCount\n    }\n  }\n": types.GetUserProgressDetailDocument,
    "\n  query GetUserProgressImage {\n    getUserProgressDetail {\n      progressImage\n    }\n  }\n": types.GetUserProgressImageDocument,
    "\n  query GetUserActionCount {\n    getUserActionCount\n  }\n": types.GetUserActionCountDocument,
    "\n  query getTotalActionWeeks($neighbourhood: String!) {\n    getTotalActionWeeks(neighbourhood: $neighbourhood)\n  }\n": types.GetTotalActionWeeksDocument,
    "\n  query getUserActionWeekImpact {\n    getUserActionWeekImpact {\n      id\n      userId\n      actionWeeks\n      lastActionCompletionWeek\n      impacts {\n        id\n        name\n        dataTags\n        image\n        richDescription\n        pureImage\n      }\n    }\n  }\n": types.GetUserActionWeekImpactDocument,
};

/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = gql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function gql(source: string): unknown;

/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  mutation CompleteUserActionItem(\n    $userActionItemId: String\n    $complete: Boolean\n    $file: Upload\n  ) {\n    upsertUserActionAndActionItem(\n      userActionItemInput: {\n        id: $userActionItemId\n        complete: $complete\n        imageUpload: $file\n      }\n    ) {\n      id\n      actionId\n      userId\n      trackId\n      ownerId\n      complete\n      rejected\n      verified\n      createdBy\n      createdAt\n      userActionItems {\n        id\n        actionItemId\n        userActionId\n        image\n        data\n        location\n        complete\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation CompleteUserActionItem(\n    $userActionItemId: String\n    $complete: Boolean\n    $file: Upload\n  ) {\n    upsertUserActionAndActionItem(\n      userActionItemInput: {\n        id: $userActionItemId\n        complete: $complete\n        imageUpload: $file\n      }\n    ) {\n      id\n      actionId\n      userId\n      trackId\n      ownerId\n      complete\n      rejected\n      verified\n      createdBy\n      createdAt\n      userActionItems {\n        id\n        actionItemId\n        userActionId\n        image\n        data\n        location\n        complete\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  mutation CreateUserActionCompost(\n    $trackId: String\n    $userId: String\n    $actionId: String\n  ) {\n    upsertUserActionAndActionItem(\n      userActionInput: {\n        trackId: $trackId\n        userId: $userId\n        actionId: $actionId\n        complete: false\n      }\n    ) {\n      id\n      userId\n      trackId\n      actionId\n      complete\n      actionCompleteDate\n      userActionItems {\n        id\n        userActionId\n        actionItemId\n        complete\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation CreateUserActionCompost(\n    $trackId: String\n    $userId: String\n    $actionId: String\n  ) {\n    upsertUserActionAndActionItem(\n      userActionInput: {\n        trackId: $trackId\n        userId: $userId\n        actionId: $actionId\n        complete: false\n      }\n    ) {\n      id\n      userId\n      trackId\n      actionId\n      complete\n      actionCompleteDate\n      userActionItems {\n        id\n        userActionId\n        actionItemId\n        complete\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  mutation CreateUserAction(\n    $trackId: String\n    $userId: String\n    $actionId: String\n    $complete: Boolean\n    $actionCompleteDate: String\n  ) {\n    upsertUserActionAndActionItem(\n      userActionInput: {\n        trackId: $trackId\n        userId: $userId\n        actionId: $actionId\n        complete: $complete\n        actionCompleteDate: $actionCompleteDate\n      }\n    ) {\n      id\n      userId\n      trackId\n      actionId\n      complete\n      actionCompleteDate\n      progressImage\n      userActionItems {\n        id\n        userActionId\n        actionItemId\n        complete\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation CreateUserAction(\n    $trackId: String\n    $userId: String\n    $actionId: String\n    $complete: Boolean\n    $actionCompleteDate: String\n  ) {\n    upsertUserActionAndActionItem(\n      userActionInput: {\n        trackId: $trackId\n        userId: $userId\n        actionId: $actionId\n        complete: $complete\n        actionCompleteDate: $actionCompleteDate\n      }\n    ) {\n      id\n      userId\n      trackId\n      actionId\n      complete\n      actionCompleteDate\n      progressImage\n      userActionItems {\n        id\n        userActionId\n        actionItemId\n        complete\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  mutation UpdateUserActionCompost(\n    $userActionId: String\n    $actionCompleteDate: String\n    $complete: Boolean\n  ) {\n    upsertUserActionAndActionItem(\n      userActionInput: {\n        id: $userActionId\n        actionCompleteDate: $actionCompleteDate\n        complete: $complete\n      }\n    ) {\n      id\n      userId\n      trackId\n      actionId\n      complete\n      actionCompleteDate\n      userActionItems {\n        id\n        userActionId\n        actionItemId\n        complete\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation UpdateUserActionCompost(\n    $userActionId: String\n    $actionCompleteDate: String\n    $complete: Boolean\n  ) {\n    upsertUserActionAndActionItem(\n      userActionInput: {\n        id: $userActionId\n        actionCompleteDate: $actionCompleteDate\n        complete: $complete\n      }\n    ) {\n      id\n      userId\n      trackId\n      actionId\n      complete\n      actionCompleteDate\n      userActionItems {\n        id\n        userActionId\n        actionItemId\n        complete\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  mutation CompleteUserActionCompost(\n    $userActionId: String\n    $actionCompleteDate: String\n    $complete: Boolean\n  ) {\n    upsertUserActionAndActionItem(\n      userActionInput: {\n        id: $userActionId\n        actionCompleteDate: $actionCompleteDate\n        complete: $complete\n      }\n      isCompostMVP: true\n    ) {\n      id\n      userId\n      trackId\n      actionId\n      complete\n      actionCompleteDate\n      userActionItems {\n        id\n        userActionId\n        actionItemId\n        complete\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation CompleteUserActionCompost(\n    $userActionId: String\n    $actionCompleteDate: String\n    $complete: Boolean\n  ) {\n    upsertUserActionAndActionItem(\n      userActionInput: {\n        id: $userActionId\n        actionCompleteDate: $actionCompleteDate\n        complete: $complete\n      }\n      isCompostMVP: true\n    ) {\n      id\n      userId\n      trackId\n      actionId\n      complete\n      actionCompleteDate\n      userActionItems {\n        id\n        userActionId\n        actionItemId\n        complete\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  mutation incrementStreak {\n    incrementStreak {\n      streak\n      streakUpdatedAt\n    }\n  }\n"): (typeof documents)["\n  mutation incrementStreak {\n    incrementStreak {\n      streak\n      streakUpdatedAt\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  mutation fetchStreak {\n    fetchStreak {\n      streak\n      streakUpdatedAt\n    }\n  }\n"): (typeof documents)["\n  mutation fetchStreak {\n    fetchStreak {\n      streak\n      streakUpdatedAt\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  query getCurrentActionWeek {\n    getCurrentActionWeek {\n      id\n      userId\n      actionId\n      trackId\n      actionWeeks\n      lastActionCompletionWeek\n      neighbourhood\n      state\n      createdAt\n      updatedAt\n      createdBy\n      updatedBy\n      ownerId\n      user {\n        displayName\n        profilePicture\n      }\n    }\n  }\n"): (typeof documents)["\n  query getCurrentActionWeek {\n    getCurrentActionWeek {\n      id\n      userId\n      actionId\n      trackId\n      actionWeeks\n      lastActionCompletionWeek\n      neighbourhood\n      state\n      createdAt\n      updatedAt\n      createdBy\n      updatedBy\n      ownerId\n      user {\n        displayName\n        profilePicture\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  query ActionDetails {\n    getActionDetails {\n      id\n      name\n      title\n      dataTags\n      isRecurring\n      trackId\n      trackOrder\n      rewardAmount\n      onBoardingCompleted\n      actionCompleted\n      callToAction\n      completedActionText\n      userActions {\n        id\n        complete\n        actionCompleteDate\n        userActionItems {\n          id\n        }\n      }\n      localeString {\n        name\n        title\n        rewardAmountText\n      }\n    }\n  }\n"): (typeof documents)["\n  query ActionDetails {\n    getActionDetails {\n      id\n      name\n      title\n      dataTags\n      isRecurring\n      trackId\n      trackOrder\n      rewardAmount\n      onBoardingCompleted\n      actionCompleted\n      callToAction\n      completedActionText\n      userActions {\n        id\n        complete\n        actionCompleteDate\n        userActionItems {\n          id\n        }\n      }\n      localeString {\n        name\n        title\n        rewardAmountText\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  mutation forgotPasswordMutation($email: String!) {\n    forgotPassword(email: $email)\n  }\n"): (typeof documents)["\n  mutation forgotPasswordMutation($email: String!) {\n    forgotPassword(email: $email)\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  mutation CreateNewBackendUser(\n    $displayName: String!\n    $userId: String!\n    $userSettingId: String!\n    $lastName: String!\n    $firstName: String!\n    $zip: Int!\n  ) {\n    createUpdateUserDetails(\n      userInput: { id: $userId, displayName: $displayName }\n      userSettingInput: {\n        id: $userSettingId\n        userId: $userId\n        firstName: $firstName\n        lastName: $lastName\n        zip: $zip\n      }\n    ) {\n      id\n      username\n      displayName\n      profilePicture\n      searchTsv\n      type\n      createdAt\n      updatedAt\n      dataTags\n      isAnonymousUser\n      createdAt\n      updatedAt\n      userSetting {\n        zip\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation CreateNewBackendUser(\n    $displayName: String!\n    $userId: String!\n    $userSettingId: String!\n    $lastName: String!\n    $firstName: String!\n    $zip: Int!\n  ) {\n    createUpdateUserDetails(\n      userInput: { id: $userId, displayName: $displayName }\n      userSettingInput: {\n        id: $userSettingId\n        userId: $userId\n        firstName: $firstName\n        lastName: $lastName\n        zip: $zip\n      }\n    ) {\n      id\n      username\n      displayName\n      profilePicture\n      searchTsv\n      type\n      createdAt\n      updatedAt\n      dataTags\n      isAnonymousUser\n      createdAt\n      updatedAt\n      userSetting {\n        zip\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  query GetUserProgressDetail {\n    getUserProgressDetail {\n      description\n      displayName\n      sproutCount\n      socialProof {\n        detail\n        profilePicture\n        userName\n      }\n      progressImage\n      progressPercentage\n      streakCount\n    }\n  }\n"): (typeof documents)["\n  query GetUserProgressDetail {\n    getUserProgressDetail {\n      description\n      displayName\n      sproutCount\n      socialProof {\n        detail\n        profilePicture\n        userName\n      }\n      progressImage\n      progressPercentage\n      streakCount\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  query GetUserProgressImage {\n    getUserProgressDetail {\n      progressImage\n    }\n  }\n"): (typeof documents)["\n  query GetUserProgressImage {\n    getUserProgressDetail {\n      progressImage\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  query GetUserActionCount {\n    getUserActionCount\n  }\n"): (typeof documents)["\n  query GetUserActionCount {\n    getUserActionCount\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  query getTotalActionWeeks($neighbourhood: String!) {\n    getTotalActionWeeks(neighbourhood: $neighbourhood)\n  }\n"): (typeof documents)["\n  query getTotalActionWeeks($neighbourhood: String!) {\n    getTotalActionWeeks(neighbourhood: $neighbourhood)\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  query getUserActionWeekImpact {\n    getUserActionWeekImpact {\n      id\n      userId\n      actionWeeks\n      lastActionCompletionWeek\n      impacts {\n        id\n        name\n        dataTags\n        image\n        richDescription\n        pureImage\n      }\n    }\n  }\n"): (typeof documents)["\n  query getUserActionWeekImpact {\n    getUserActionWeekImpact {\n      id\n      userId\n      actionWeeks\n      lastActionCompletionWeek\n      impacts {\n        id\n        name\n        dataTags\n        image\n        richDescription\n        pureImage\n      }\n    }\n  }\n"];

export function gql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;