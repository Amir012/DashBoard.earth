import {
  ScrollView,
  View,
  Text,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  Keyboard,
  Modal,
  FlatList,
} from "react-native";
import { AntDesign } from "@expo/vector-icons";
import React, { useState, useEffect, useRef } from "react";
import Screen from "components/Screen";
import Button from "components/Button";
import Header from "components/Header";
import {
  useTheme,
  TextInput,
  ActivityIndicator,
  Checkbox,
} from "react-native-paper";
import { Styles } from "./styles";
import Colors from "constants/Colors";
import { SubmissionState } from "./submissionState";
import { useMutation, useQuery } from "@apollo/client";
import {
  UserFormMutation,
  updateUserAnswerMutation,
  GET_FORM_LENGTH,
  updateUserFormMutation,
} from "modules/Forms";
import {
  ACTION_QUESTIONS,
  COMPLETE_USER_ACTION,
  COMPLETE_USER_ACTION_FOR_FORM,
} from "modules/Actions";
import { useRecoilValue } from "recoil";
import { LoggedInUserId } from "services/state";
import RBSheet from "react-native-raw-bottom-sheet";
import BottomTermsAndCondition from "components/BottomTermsAndCondition";
import { Input, Center } from "native-base";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilState } from "recoil";
import { LanguageData } from "services/state";
import Typography from "constants/Typography";
import { GET_PROGRAM_TRACK_ACTIONS } from "modules/Program";
import { analytics } from "services/analytics";
import { useSegment } from "hooks/useSegment";
import YardAvailableTrees from "screens/ActionScreen/YardTreeFlow/YardAvailableTress";
import YardRightTree from "screens/ActionScreen/YardTreeFlow/YardRightTree";
import CommitCareScreen from "screens/ActionScreen/YardTreeFlow/CommitCareScreen";
import useKeyboard from "constants/useKeyBoard";

interface Props {
  questionsList?: [];
  route: any;
  navigation: any;
}

const FormActionScreen: React.FC<Props> = ({ route, navigation }) => {
  const language = useRecoilState(LanguageData);
  const {
    userActionItemId,
    userActionId,
    ownerId,
    questionsList,
    formId,
    description,
    title,
    stepData,
  } = route.params;
  const [error, setError] = useState<any>(false);
  const [state, setState] = useState<any>(false);
  const [success, setSuccess] = useState<any>(false);
  const [userAnswers, setuserAnswers] = useState<any>([]);
  const sheetRef = useRef<any>();
  const { Segment } = useSegment();
  const [tempQuestionsList, setTempQuestionsList] =
    useState<any>(questionsList);
  const [textQuestion, setTextQuestions] = useState<any>([]);
  const [pageTitileLable, setPageTitileLable] = useState<any>("");
  const [pageDescriptionLable, setPageDescriptionLable] = useState<any>("");
  const [currentPageNum, setcurrentPageNum] = useState<any>(0);
  const [visible, setVisible] = useState<any>(false);
  const [visibleInfoWhole, setVisibleInfoWhole] = useState<any>(false);
  const [visibleCommitToCare, setVisibleCommitToCare] = useState<any>(false);
  const [userFormId, setUserFormId] = useState<any>(null);
  const [choiceListItems, setChoicelistItems] = useState<any>([]);
  const [label, setLabel] = useState("");
  const [questionsInputValue, setquestionsInputValue] = useState<any>("");
  const [updateUserAnswer, { error: AnswerError }] = useMutation(
    updateUserAnswerMutation,
    {}
  );
  const [completeUserAction] = useMutation(COMPLETE_USER_ACTION);
  const [completeUserActionForForm] = useMutation(
    COMPLETE_USER_ACTION_FOR_FORM
  );
  const [completeUserFormMutation] = useMutation(updateUserFormMutation);
  const [choiceValue, setChoiceValue] = useState<any>([]);
  const [checkBoxValue, setCheckBoxValue] = useState<any>([]);
  const [infoWholeImage, setInfoWholeImage] = useState<any>(null);
  const [commitToCareAction, setCommitToCareAction] = useState<any>(null);
  const [inputValue, setInputValue] = useState<any>([]);
  const [multipleChoiceCounter, SetmultipleChoiceCounter] = useState<any>(0);
  const [isCheckBox, setIsCheckBox] = useState<any>([]);
  const [inputError, setInputError] = useState<any>([]);
  const [compulsoryInput, setCompulsoryInput] = useState<any>([]);
  const [filledByUser, setFilledByUser] = useState<any>([]);
  const [QuestionId, setQuestionId] = useState<any>(0);
  const [QuestionIsRequired, setQuestionIsRequired] = useState<any>(false);
  const [loadingData, setLoadingData] = useState<any>(true);
  const isKeyboardOpen = useKeyboard();

  const [createUserForm] = useMutation(UserFormMutation, {
    onCompleted: (response) => {
      setuserAnswers([
        ...response?.createUserForm?.userForm?.userAnswers.nodes,
      ]);
    },
  });

  useEffect(() => {
    callAnalytics("action item - form started");
  }, [title]);

  const [buttonDisabled, setButtonDisabled] = useState<any>(true);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const [TermsAndCondition, setTermsAndCondition] = useState<any>(0);
  const theme = useTheme();

  const {
    error: errorValue,
    loading,
    data,
  } = useQuery(GET_FORM_LENGTH, {
    variables: { formId, userId: loggedInUserId },
    fetchPolicy: "network-only",
  });

  let count = 0;
  useEffect(() => {
    if (data) {
      if (data?.userForms?.totalCount > 0) {
        setuserAnswers(data?.userForms?.nodes[0]?.userAnswers?.nodes);
        setUserFormId(data?.userForms?.nodes[0]?.id);
      } else {
        if (formId) {
          createUserForm({
            variables: { formId, userActionId, userActionItemId },
          }).then((res) => {
            setUserFormId(res?.data?.createUserForm?.userForm?.id);
          });
        }
      }
      getFormQuestions(0);
    }
  }, [data]);

  useEffect(() => {
    let isValid = inputError.find(
      (val: any) => val !== "" && val !== undefined
    );
    let array = [];
    compulsoryInput?.filter((item: any) =>
      filledByUser?.filter((data: any) => {
        if (data?.id === item?.id && data?.text !== "") {
          array.push(data?.id);
        }
      })
    );
    if (array?.length === compulsoryInput?.length && !isValid) {
      setButtonDisabled(false);
    } else {
      setButtonDisabled(true);
    }
  }, [
    inputError,
    choiceValue,
    filledByUser,
    multipleChoiceCounter,
    checkBoxValue,
    isCheckBox,
  ]);

  const handleQuestionsList =
    (questions: any, i: any, item: any) => (text: any) => {
      let index = inputValue.findIndex(
        (value: any) => value?.label === questions?.label
      );
      if (text) {
        if (inputValue.length > 0) {
          inputValue.find((item: any) => item.label === questions?.label);
          if (inputValue) inputValue[index].text = text;
        }
        setquestionsInputValue(text);
        inputError[index] = "";
        setInputError([...inputError]);
      } else {
        if (inputValue.length > 0) {
          inputValue.find((item: any) => item.label === questions?.Label);
          if (inputValue) inputValue[index].text = text;
        }
        setquestionsInputValue(text);
        inputError[index] = `Please enter ${questions?.label}`;
        setInputError([...inputError]);
      }
      setInputEnterByUserEnd(questions);
      setInputValue([...inputValue]);
    };

  const handleValue = (Label: any, item: any) => {
    const data = inputValue.find((item: any) => item.label === Label);
    let FiledAwnser = item?.template?.userQuestionTemplateAnswers?.nodes?.find(
      (value: any) => {
        if (value?.answer !== "") return value?.answer;
      }
    );
    if (data?.text || data?.text === "") {
      return data?.text;
    }
    return FiledAwnser?.answer;
  };

  const handleTermsAndCondition = () => {
    sheetRef.current.open();
  };

  const handleSubmitTerms = async () => {
    // const termsCondition = questionsList.find((item: any) => {
    //   return [
    //     "agree-to-terms-and-conditions",
    //     "terms-and-conditions-question-ui",
    //   ].includes(item?.question?.questionType?.slug);
    // });
    // if (termsCondition) {
    //   const { questionValueId, questionId, id } = FilterQuestionId(
    //     userAnswers,
    //     termsCondition?.question?.id
    //   );
    //   setInputEnterByUserEnd(termsCondition?.question);
    //   await updateUserAnswer({
    //     variables: {
    //       formId,
    //       checkbox: true,
    //       text: "true",
    //       userId: loggedInUserId,
    //       questionValueId,
    //       ownerId,
    //       id,
    //     },
    //   });
    // }
    let unique: any = [
      ...new Set(questionsList?.map((item: any) => item.pageNum)),
    ];
    if (unique?.length > currentPageNum + 1) {
      getFormQuestions(currentPageNum + 1);
    } else {
      await completeUserActionForForm({
        variables: { userActionItemId },
        refetchQueries: [GET_PROGRAM_TRACK_ACTIONS],
      })
        .then((res) => {
          setState(true);
        })
        .catch((error) => {
          setError(true);
        });
      completeUserFormMutation({
        variables: { userFormId: userFormId },
      });
      callAnalytics("action item - form completed");
      if (
        stepData?.localeStrings?.richDescription ||
        stepData?.image?.url ||
        stepData?.localeStrings?.richCompletionConfirmation
      ) {
        navigation.replace("YardCongratsScreen", { stepData });
      } else {
        setSuccess(true);
      }
    }
  };

  const handleSubmit = async () => {
    await completeUserActionForForm({
      variables: { userActionItemId },
      refetchQueries: [GET_PROGRAM_TRACK_ACTIONS],
    })
      .then((res) => {
        setState(true);
      })
      .catch((error) => {
        setError(true);
      });

    await completeUserFormMutation({
      variables: { userFormId },
    });
    callAnalytics("action item - form completed");
    if (
      stepData?.localeStrings?.richDescription ||
      stepData?.image?.url ||
      stepData?.localeStrings?.richCompletionConfirmation
    ) {
      navigation.replace("YardCongratsScreen", { stepData });
    } else {
      setSuccess(true);
    }
  };

  const callAnalytics = (stringName: any) => {
    analytics.track(stringName, {
      actionTitle: title,
      actionItemDescription: stepData?.localeStrings?.description,
    });
    Segment?.cio?.track(loggedInUserId, {
      name: stringName,
      data: {
        actionTitle: title,
        actionItemDescription: stepData?.localeStrings?.description,
      },
    });
  };

  const submitButton = () => {
    if (
      ["agree-to-terms-and-conditions"].includes(
        TermsAndCondition?.questionType?.slug
      )
    ) {
      handleTermsAndCondition();
    } else {
      let unique: any = [
        ...new Set(questionsList?.map((item: any) => item.pageNum)),
      ];
      if (unique?.length > currentPageNum + 1) {
        getFormQuestions(currentPageNum + 1);
      } else {
        handleSubmit();
      }
    }
  };

  const submitButtonLable = () => {
    if (
      ["agree-to-terms-and-conditions"].includes(
        TermsAndCondition?.questionType?.slug
      )
    ) {
      return LanguageTranslation("NEXT", language[0]);
    } else {
      let unique: any = [
        ...new Set(questionsList?.map((item: any) => item.pageNum)),
      ];
      if (unique?.length > currentPageNum + 1) {
        return LanguageTranslation("NEXT", language[0]);
      }
      return "Submit";
    }
  };

  const getFormQuestions = (pageNumber: any) => {
    setLoadingData(true);
    if (questionsList.length > 0) {
      setFilledByUser([]);
      setChoiceValue([]);
      let fillByUserNew: any = [];
      let fillByUserMultipleChoice: any = [];
      let multiplAndBoxArray: any = [];
      let isRequiredInput: any = [];
      let isRequired: any = [];
      setcurrentPageNum(pageNumber);
      let tempArray: any = [];
      let textQuestions: any = [];
      let firstTitle = false;
      let pagesSepratingArray: any = [];
      let InputValueNew: any = [];
      let unique: any = [
        ...new Set(questionsList?.map((item: any) => item.pageNum)),
      ];
      unique?.map((value: any) => {
        tempArray = [];
        questionsList?.filter((item: any) => {
          if (value === item.pageNum) {
            tempArray.push(item);
          }
        });
        pagesSepratingArray.push({ nodes: [...tempArray], complete: false });
      });
      setVisibleInfoWhole(false);
      setVisibleCommitToCare(false);
      setCommitToCareAction(null);
      setInfoWholeImage(null);
      setTermsAndCondition(0);
      pagesSepratingArray[pageNumber]?.nodes?.filter((item: any) => {
        if (!firstTitle) {
          firstTitle = true;
          setPageTitileLable(item?.pageTitle);
          setPageDescriptionLable(item?.pageDescription);
        }
        if (item?.question?.isRequired) {
          isRequired.push({
            id: item?.question?.id,
            isRequired: item?.question?.isRequired,
          });
        }
        isRequiredInput.push({
          id: item?.question?.id,
          isRequired: item?.question?.isRequired,
        });
        if (
          [
            "text",
            "email",
            "phone-number",
            "numeric",
            "signature",
            "long-text",
          ].includes(item?.question?.questionType?.slug.trim())
        ) {
          textQuestions.push({
            ...item?.question,
            questionPrompt: item?.question?.localeStrings?.questionPrompt,
            pageTitle: item?.pageTitle,
          });
        }
        if (item?.question?.questionType?.slug === "checkbox") {
          checkBoxValue.push({
            checked: false,
            label: item?.question?.label,
          });
          multiplAndBoxArray.push({
            ...item,
            questionPrompt: item?.question?.localeStrings?.questionPrompt,
            pageTitle: item?.pageTitle,
          });
        }
        if (
          ["agree-to-terms-and-conditions"].includes(
            item?.question?.questionType?.slug
          )
        ) {
          setTermsAndCondition({
            ...item?.question,
            questionPrompt: item?.question?.localeStrings?.questionPrompt,
            pageTitle: item?.pageTitle,
          });
        }
        if (
          item?.question?.questionType?.slug === "multiple-choice" &&
          item?.question?.template?.values?.nodes?.length > 0
        ) {
          count++;
          item?.question?.template?.userQuestionTemplateAnswers?.nodes?.find(
            (value: any) => {
              if (value?.answer !== "") {
                  let inputIs = { text: value?.answer, label: item?.question?.localeStrings?.label, id: item?.question?.id };
                  fillByUserMultipleChoice.push(inputIs);
                  return;
                };              
              }
          );          
          multiplAndBoxArray.push({
            ...item,
            questionPrompt: item?.question?.localeStrings?.questionPrompt,
            pageTitle: item?.pageTitle,
          });
        }
        if (item?.question?.questionType?.slug === "info-picture-whole-page") {
          setInfoWholeImage({
            ...item,
            questionPrompt: item?.question?.localeStrings?.questionPrompt,
            pageTitle: item?.pageTitle,
          });
          setVisibleInfoWhole(true);
        }
        if (
          item?.question?.questionType?.slug ===
          "terms-and-conditions-question-ui"
        ) {
          setCommitToCareAction({
            ...item,
            questionPrompt: item?.question?.localeStrings?.questionPrompt,
            pageTitle: item?.pageTitle,
          });
          setVisibleCommitToCare(true);
        }
        if (
          [
            "text",
            "email",
            "phone-number",
            "numeric",
            "signature",
            "long-text",
          ].includes(item?.question?.questionType?.slug.trim())
        ) {
          let dataIs = item?.question?.template?.userQuestionTemplateAnswers?.nodes?.find(
            (value: any) => {
              if (value?.answer !== "") {
                  let inputIs = { isRequired: item?.question?.isRequired, id: item?.question?.id, text: value?.answer };
                  fillByUserNew.push(inputIs);
                  return value?.answer
                };              
              }
          );
          InputValueNew.push({
            text: item?.question?.values?.nodes[0]?.text || dataIs?.answer,
            label: item?.question?.label,
          });
        }
      });
      if(fillByUserNew?.length > 0){
        setFilledByUser([...fillByUserNew, ...fillByUserMultipleChoice]);
      }
      if(fillByUserMultipleChoice?.length){
        setChoiceValue([...fillByUserMultipleChoice]);
      }

      setInputError([]);
      setCompulsoryInput(isRequired);
      setTempQuestionsList(multiplAndBoxArray);
      setTextQuestions(textQuestions);
      SetmultipleChoiceCounter(count);
      setCheckBoxValue(checkBoxValue);
      setInputValue(InputValueNew);
    }
    setLoadingData(false);
  };

  const styles: any = Styles({ error });
  const stateHandler = () => {
    if (error) {
      setError(false);
      setState(false);
    }
  };

  const FilterQuestionId = (answer: any, id: any) => {
    const result = answer?.find((item: any) => item?.questionId === id);
    return result;
  };

  const validData = (label: any, text: any) => {
    let check = false;
    var mailformat = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,9})+$/;
    var phoneNumberPattern = /^\(?(\d{3})\)?[- ]?(\d{3})[- ]?(\d{4})$/;
    if (label === "email" && text?.match(mailformat)) {
      check = true;
    } else if (label === "phone-number" && phoneNumberPattern.test(text)) {
      check = true;
    } else if (label === "text" || label === "signature") {
      check = true;
    } else if (label === "numeric") {
      check = true;
    }
    return check;
  };

  const onBlur = (answers: any, questions: any, i: any) => {
    const data = inputValue.find(
      (item: any) => item.label === questions?.label
    );

    const result = FilterQuestionId(answers, questions?.id);
    if (questionsInputValue || data?.text) {
      if (
        questions?.questionType?.slug === "email" ||
        questions?.questionType?.slug === "text" ||
        questions?.questionType?.slug === "numeric" ||
        questions?.questionType?.slug === "signature" ||
        questions?.questionType?.slug === "phone-number"
      ) {
        if (validData(questions?.questionType?.slug, data?.text)) {
          updateUserAnswer({
            variables: {
              formId,
              text: data?.text ?? questionsInputValue,
              userId: loggedInUserId,
              questionValueId: result?.questionValueId,
              ownerId,
              id: result?.id,
            },
            refetchQueries: [ACTION_QUESTIONS],
          });
          setquestionsInputValue("");
        } else {
          inputError[i] = `Please enter valid ${questions?.label}`;
          setInputError([...inputError]);
        }
      }
    } else {
      inputError[i] = `Please enter ${questions?.label}`;
      setInputError([...inputError]);
    }
    setInputEnterByUserEnd(questions);
  };
  const handleMultipleItems = (
    id: any,
    ListItems: any,
    label: any,
    question: any,
    i: any
  ) => {
    if (isKeyboardOpen) {
      Keyboard?.dismiss();
    } else {
      setQuestionId(id);
      setVisible(true);
      setquestionsInputValue(label);
      setQuestionIsRequired(question?.isRequired);
      setChoicelistItems([...ListItems]);
      setLabel(label);
    }
  };

  const setInputEnterByUserEnd = (questions: any) => {
    let IdIs = questions?.id ? questions?.id : QuestionId;
    let isRequiredFiled = questions?.isRequired
      ? questions?.isRequired
      : QuestionIsRequired;
    const data = inputValue.find(
      (item: any) => item.label === questions?.label
    );
    let textInput = data?.text ? data?.text : questionsInputValue;
    const isInputAlready = filledByUser?.find(
      (itemValue: any) => itemValue?.id === IdIs
    );
    let inputIs = [{ isRequired: isRequiredFiled, id: IdIs, text: textInput }];
    const inputExistIndex = filledByUser?.findIndex(
      ({ id }: any) => id === IdIs
    );
    let combinedInput = [...filledByUser, ...inputIs];
    if (!isInputAlready) {
      setFilledByUser([...combinedInput]);
    } else if (isInputAlready) {
      filledByUser?.splice(inputExistIndex, 1, {
        isRequired: isRequiredFiled,
        id: IdIs,
        text: textInput,
      });
      setFilledByUser([...filledByUser]);
    }
  };

  const setInputEnterByUserEndNew = (questions: any) => {
    let IdIs = questions?.id ? questions?.id : QuestionId;
    let isRequiredFiled = questions?.isRequired
      ? questions?.isRequired
      : QuestionIsRequired;
    const data = inputValue.find(
      (item: any) => item.label === questions?.label
    );
    let textInput = data?.text ? data?.text : questionsInputValue;
    const isInputAlready = filledByUser?.find(
      (itemValue: any) => itemValue?.id === IdIs
    );
    let inputIs = [{ isRequired: isRequiredFiled, id: IdIs, text: textInput }];
    const inputExistIndex = filledByUser?.findIndex(
      ({ id }: any) => id === IdIs
    );
    let combinedInput = [...filledByUser, ...inputIs];
    if (!isInputAlready) {
      setFilledByUser([...combinedInput]);
    } else if (isInputAlready) {
      filledByUser?.splice(inputExistIndex, 1, {
        isRequired: isRequiredFiled,
        id: IdIs,
        text: textInput,
      });
      setFilledByUser([...filledByUser]);
    }
    return filledByUser;
  };

  const handleItemsValue = (item: any, value: any) => {
    setInputEnterByUserEnd(item);
    handleItems(item?.localeStrings?.text, label, userAnswers, QuestionId);
  };

  const handleClearItem = (question_id: any) => {
    if (choiceValue.length > 0) {
      const indexValue = choiceValue.findIndex(
        (item: any) => item.id === question_id
      );
      choiceValue?.splice(indexValue, 1);
      const { questionValueId, id } = FilterQuestionId(userAnswers, QuestionId);
      updateUserAnswer({
        variables: {
          formId,
          text: "",
          userId: loggedInUserId,
          questionValueId,
          ownerId,
          id,
        },
        refetchQueries: [ACTION_QUESTIONS]
      });
    }
  };

  const handleItems = (
    text: any,
    Label: any,
    answers: any,
    questionsId: any
  ) => {
    const { questionValueId, id } = FilterQuestionId(answers, questionsId);
    setLabel(text);

    if (text) {
      updateUserAnswer({
        variables: {
          formId,
          text,
          userId: loggedInUserId,
          questionValueId,
          ownerId,
          id,
        },
        refetchQueries: [ACTION_QUESTIONS]
      });
      const result = choiceValue.find((item: any, i: any) => {
        if (item?.id === questionsId) {
          choiceValue[i].text = text;
          return Label;
        }
      });
      if (!result) {
        choiceValue.push({ text, label: Label, id: QuestionId });
      }
      setChoiceValue([...choiceValue]);
    }
  };

  const choiceValuehandling = (question: any, item: any) => {
    let FiledAwnser =
      item?.question?.template?.userQuestionTemplateAnswers?.nodes.find(
        (value: any) => {
          if (value?.answer !== "") return value?.answer;
        }
      );
    if (choiceValue.length > 0) {
      const result = choiceValue.find((item: any) => item.id === question?.id);

      return result?.text;
    }

    return FiledAwnser?.answer;
  };

  const CheckValuehandling = (Label: any) => {
    if (checkBoxValue.length > 0) {
      const result = checkBoxValue.find((item: any) => item.label === Label);
      return result?.checked ? "checked" : "unchecked";
    }
  };

  const handleCheckBox = (answers: any, questions: any, j: any) => {
    const { questionValueId, questionId, id } = FilterQuestionId(
      answers,
      questions?.id
    );
    const data: any = checkBoxValue.filter(
      ({ checked, label }: any, i: any) => {
        if (questions?.label === label) {
          checkBoxValue[i].checked = !checked;
          isCheckBox[i] = !checked;
          setIsCheckBox(isCheckBox);
          updateUserAnswer({
            variables: {
              formId,
              checkbox: checkBoxValue[i].checked,
              text: JSON.stringify(checkBoxValue[i].checked),
              userId: loggedInUserId,
              questionValueId,
              ownerId,
              id,
            },
          });
        }
        return label;
      }
    );

    if (!data) {
      updateUserAnswer({
        variables: {
          formId,
          text: JSON.stringify(checkBoxValue[0].checked),
          userId: loggedInUserId,
          questionValueId,
          ownerId,
          id,
        },
      });
      // choiceValue.push({ text, label: Label });
    }
    setCheckBoxValue([...checkBoxValue]);
  };

  const handleBackPress = () => {
    navigation.goBack();
  };

  return (
    <Screen style={{ backgroundColor: Colors.warmNeutralGround }}>
      <Header
        showBackButton
        customBack={handleBackPress}
        containerStyle={{ marginTop: 32 }}
        titleStyle={styles.headerTitle}
      />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        {loadingData ? (
          <ActivityIndicator
            style={{ flex: 1 }}
            color={Colors.boldGreenGround}
            size="small"
          />
        ) : (
          <ScrollView style={styles.scrollView}>
            {state ? (
              <>
                {success ? (
                  <SubmissionState
                    error={false}
                    iconName="checkmark"
                    buttonTitle=""
                    stateHandler={stateHandler}
                    title="Success! Form submitted."
                    description="You’ll receive an email with more info."
                  />
                ) : null}
                {error ? (
                  <SubmissionState
                    iconName="alert-circle-outline"
                    error
                    stateHandler={stateHandler}
                    buttonTitle="Reload the form"
                    title="Something went wrong."
                    description="Please try again.."
                  />
                ) : null}
              </>
            ) : (
              <View style={{ paddingHorizontal: 20 }}>
                {pageTitileLable && (
                  <Text style={styles.pageTitle}>{pageTitileLable}</Text>
                )}
                {pageDescriptionLable && (
                  <Text style={styles.pageDescripton}>
                    {pageDescriptionLable}
                  </Text>
                )}
                {textQuestion.map((item: any, i: any) => {
                  const { questionOrder, question } = item;
                  const Error = inputError[i];
                  return (
                    <View key={item?.id}>
                      {item?.questionPrompt && (
                        <Text style={styles.questionPromptText}>
                          {item?.questionPrompt}
                        </Text>
                      )}

                      <TextInput
                        onBlur={() => onBlur(userAnswers, item, i)}
                        onSubmitEditing={() => onBlur(userAnswers, item, i)}
                        style={[
                          styles.input,
                          Typography.Bodyregular,
                          { marginTop: 20 },
                        ]}
                        value={handleValue(item?.label, item)}
                        outlineColor={Colors.iconGray}
                        activeOutlineColor={Colors.lightGreen}
                        underlineColor="transparent"
                        activeUnderlineColor="transparent"
                        underlineColorAndroid="transparent"
                        mode="outlined"
                        key={i}
                        theme={{
                          ...theme,
                          colors: {
                            primary: Colors.lightGreen,
                            text: Colors.primaryGround900,
                            background: Colors.warmNeutralGround,
                            placeholder: Colors.iconGray,
                          },
                        }}
                        keyboardType={
                          item?.questionType?.slug === "phone-number"
                            ? "phone-pad"
                            : "default"
                        }
                        returnKeyType={Platform.OS === "ios" ? "next" : "go"}
                        error={Error}
                        label={item?.localeStrings?.label}
                        onChangeText={handleQuestionsList(item, i, question)}
                      />
                      {Error ? (
                        <Text style={{ marginTop: 4, color: Colors.error }}>
                          {Error || ""}
                        </Text>
                      ) : null}

                      {item?.helpText && (
                        <Text
                          numberOfLines={1}
                          style={{
                            ...Typography.LineTextSmall,
                            marginHorizontal: 10,
                            marginTop: 4,
                          }}
                        >
                          {item?.helpText}
                        </Text>
                      )}
                    </View>
                  );
                })}
                <FlatList
                  data={tempQuestionsList || []}
                  contentContainerStyle={{ paddingBottom: 33 }}
                  showsVerticalScrollIndicator={false}
                  keyExtractor={(item) => item?.question?.id}
                  renderItem={({ item, index }) => (
                    <>
                      {item?.question?.questionType?.slug ===
                      "multiple-choice" ? (
                        <View>
                          {item?.questionPrompt && (
                            <Text style={styles.questionPromptText}>
                              {item?.questionPrompt}
                            </Text>
                          )}
                          <TouchableOpacity
                            onPress={() => {
                              handleMultipleItems(
                                item?.question?.id,
                                item?.question?.template?.values?.nodes,
                                item?.question?.localeStrings?.label,
                                item?.question,
                                index
                              );
                            }}
                          >
                            <Text style={{ marginBottom: 3, marginTop: 17 }}>
                              {item?.question?.localeStrings?.label}
                            </Text>
                            <Center
                              style={{
                                borderColor: Colors.primaryGround900,
                                borderRadius: 5,
                                borderWidth: 0.5,
                                flexDirection: "row",
                                paddingTop: 0,
                                margin: 0,
                              }}
                            >
                              <Input
                                editable={false}
                                placeholder={`select ${item?.question?.localeStrings?.label}`}
                                InputRightElement={
                                  <AntDesign
                                    style={{ marginRight: 13 }}
                                    name="caretdown"
                                    size={12}
                                    color={Colors.primaryGround900}
                                  />
                                }
                                onTouchStart={() => {
                                  handleMultipleItems(
                                    item?.question?.id,
                                    item?.question?.template?.values?.nodes,
                                    item?.question?.localeStrings?.label,
                                    item?.question,
                                    index
                                  );
                                }}
                                style={{
                                  color: Colors.primaryGround900,
                                  marginTop: 10,
                                  fontSize: 15,
                                  marginBottom: 10,
                                }}
                                value={choiceValuehandling(
                                  item?.question,
                                  item
                                )}
                              />
                            </Center>
                          </TouchableOpacity>
                          <Modal
                            animationType={"slide"}
                            transparent={false}
                            onRequestClose={() => setVisible(false)}
                            visible={visible}
                          >
                            <View
                              style={{
                                borderRadius: 20,
                                width: "100%",
                                height: "100%",
                              }}
                            >
                              <YardAvailableTrees
                                label={label}
                                questionId={QuestionId}
                                choiceValue={choiceValue}
                                clearSelection={(itemData: any) =>
                                  handleClearItem(itemData)
                                }
                                species={choiceListItems || []}
                                setVisible={setVisible}
                                onPress={(itemData: any) =>
                                  handleItemsValue(itemData, item)
                                }
                              />
                            </View>
                          </Modal>
                        </View>
                      ) : null}
                    </>
                  )}
                />

                {tempQuestionsList?.map((item: any, i: any) => {
                  const { question } = item;
                  return (
                    <View key={question?.id}>
                      {question?.questionType?.slug === "checkbox" ? (
                        <View style={styles.checked}>
                          <Checkbox.Android
                            onClick={() =>
                              handleCheckBox(userAnswers, question, i)
                            }
                            isChecked={CheckValuehandling(question?.label)}
                            checkBoxColor={Colors.boldGreenGround}
                            style={styles.checkbox}
                          />
                          <Text
                            style={{
                              flex: 1,
                              flexWrap: "wrap",
                              color: Colors.primaryGround900,
                              marginTop: 20,
                            }}
                          >
                            {question?.localeStrings?.questionPrompt}
                          </Text>
                        </View>
                      ) : null}
                    </View>
                  );
                })}

                {!commitToCareAction && !infoWholeImage ? (
                  <Button
                    disabled={buttonDisabled}
                    onPress={() => submitButton()}
                    style={[styles.ButtonTitle, { marginBottom: 20 }]}
                    label={submitButtonLable()}
                  />
                ) : null}
                <RBSheet
                  ref={sheetRef}
                  height={600}
                  openDuration={400}
                  customStyles={{
                    container: { borderRadius: 30 },
                  }}
                >
                  <BottomTermsAndCondition
                    onSubmit={() => {
                      sheetRef?.current?.close();
                      handleSubmitTerms();
                    }}
                    textInput={TermsAndCondition}
                    onPressBack={() => {
                      sheetRef?.current?.close();
                    }}
                  />
                </RBSheet>
              </View>
            )}
          </ScrollView>
        )}
        {infoWholeImage && (
          <Modal
            animationType={"slide"}
            transparent={false}
            onRequestClose={() => setVisibleInfoWhole(false)}
            visible={visibleInfoWhole}
          >
            <View
              style={{
                borderRadius: 20,
                width: "100%",
                height: "100%",
              }}
            >
              <YardRightTree
                infoData={infoWholeImage}
                setVisible={setVisibleInfoWhole}
                onPressBack={() => handleBackPress()}
                onPress={() => handleSubmitTerms()}
              />
            </View>
          </Modal>
        )}

        {commitToCareAction && (
          <Modal
            animationType={"slide"}
            transparent={false}
            onRequestClose={() => setVisibleCommitToCare(false)}
            visible={visibleCommitToCare}
          >
            <View
              style={{
                borderRadius: 20,
                width: "100%",
                height: "100%",
              }}
            >
              <CommitCareScreen
                commitToCareData={commitToCareAction}
                setVisible={setVisibleCommitToCare}
                onPressBack={() => handleBackPress()}
                onPress={() => handleSubmitTerms()}
              />
            </View>
          </Modal>
        )}
      </KeyboardAvoidingView>
    </Screen>
  );
};

export default FormActionScreen;