import {
  ScrollView,
  View,
  Text,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  Modal
} from 'react-native';
import { AntDesign } from '@expo/vector-icons';
import React, { useState, useEffect, useRef } from 'react';
import Screen from 'components/Screen';
import Button from 'components/Button';
import Header from 'components/Header';
import { useTheme, TextInput, ActivityIndicator, Checkbox } from 'react-native-paper';
import { Styles } from './styles';
import Colors from 'constants/Colors';
import { SubmissionState } from './submissionState';
import { useMutation, useQuery } from '@apollo/client';
import {
  UserFormMutation,
  updateUserAnswerMutation,
  GET_FORM_LENGTH,
  updateUserFormMutation,
} from 'modules/Forms';
import { COMPLETE_USER_ACTION } from 'modules/Actions';
import { useRecoilValue } from 'recoil';
import { LoggedInUserId } from 'services/state';
import RBSheet from 'react-native-raw-bottom-sheet';
import BottomTermsAndCondition from 'components/BottomTermsAndCondition';
import { Input, Center } from 'native-base';
import { LanguageTranslation } from 'utils/LanguageData';
import { useRecoilState } from 'recoil';
import { LanguageData } from 'services/state';
import Typography from 'constants/Typography';
import { GET_PROGRAM_TRACK_ACTIONS } from 'modules/Program';
import { analytics } from 'services/analytics';
import { useSegment } from 'hooks/useSegment';
import YardAvailableTrees from 'screens/ActionScreen/YardTreeFlow/YardAvailableTress';
import YardRightTree from 'screens/ActionScreen/YardTreeFlow/YardRightTree';
import CommitCareScreen from 'screens/ActionScreen/YardTreeFlow/CommitCareScreen';

interface Props {
  questionsList: [];
}

const FormActionScreen: React.FC<Props> = ({ route, navigation }) => {
  const language = useRecoilState(LanguageData);
  const { userActionItemId, ownerId, questionsList, formId, description, title, stepData } =
    route.params;
  const [error, setError] = useState(false);
  const [state, setState] = useState(false);
  const [success, setSuccess] = useState(false);
  const [userAnswers, setuserAnswers] = useState([]);
  const sheetRef = useRef();
  const { Segment } = useSegment();
  const [tempQuestionsList, setTempQuestionsList] = useState(questionsList);
  const [textQuestion, setTextQuestions] = useState([]);
  const [currentPageNum, setcurrentPageNum] = useState(0);
  const [visible, setVisible] = useState(false);
  const [visibleInfoWhole, setVisibleInfoWhole] = useState(false);
  const [visibleCommitToCare, setVisibleCommitToCare] = useState(false);
  const [userFormId, setUserFormId] = useState(null);
  const [choiceListItems, setChoicelistItems] = useState([]);
  const [label, setLabel] = useState('');
  const [questionsInputValue, setquestionsInputValue] = useState('');
  const [updateUserAnswer, { error: AnswerError }] = useMutation(updateUserAnswerMutation, {});
  const [completeUserAction] = useMutation(COMPLETE_USER_ACTION);
  const [completeUserFormMutation] = useMutation(updateUserFormMutation);
  const [choiceValue, setChoiceValue] = useState([]);
  const [checkBoxValue, setCheckBoxValue] = useState([]);
  const [infoWholeImage, setInfoWholeImage] = useState(null);
  const [commitToCareAction, setCommitToCareAction] = useState(null);
  const [questionsListLenght, setQuestionsListLenght] = useState([]);
  const [inputValue, setInputValue] = useState([]);
  const [multipleChoiceCounter, SetmultipleChoiceCounter] = useState(0);
  const [CheckBoxCounter, setCheckBoxCounter] = useState(0);
  const [isCheckBox, setIsCheckBox] = useState([]);
  const [inputError, setInputError] = useState([]);
  const [inputIsRequired, setInputIsRequired] = useState([]);
  const [compulsoryInput, setCompulsoryInput] = useState([]);
  const [filledByUser, setFilledByUser] = useState([]);
  const [QuestionId, setQuestionId] = useState(0);
  const [QuestionIsRequired, setQuestionIsRequired] = useState(false);
  const [loadingData, setLoadingData] = useState(true);
  const [createUserForm] = useMutation(UserFormMutation, {
    onCompleted: (response) => {
      setuserAnswers([...response?.createUserForm?.userForm?.userAnswers.nodes]);
    },
  });

  useEffect(() => {
    callAnalytics('action item - form started');
  }, [title]);

  const {
    error: errorValue,
    loading,
    data,
  } = useQuery(GET_FORM_LENGTH, {
    variables: { formId },
    fetchPolicy: 'network-only',
  });

  const [buttonDisabled, setButtonDisabled] = useState(true);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const [TermsAndCondition, setTermsAndCondition] = useState(0);
  const [neglectArray, setNeglectArray] = useState([]);
  const theme = useTheme();
  let count = 0;
  let checkCount = 0;
  useEffect(() => {
    if (data) {
      getFormQuestions(0);
    }
  }, [data]);

  useEffect(() => {
    let isValid = inputError.find((val) => val !== '' && val !== undefined);
    // if (
    //   !isValid &&
    //   inputError.length === questionsListLenght.length - neglectArray.length &&
    //   multipleChoiceCounter == 0
    // ) {
    //   setButtonDisabled(false);
    // } else if (!isValid && inputError.length === questionsListLenght.length - neglectArray.length) {
    //   if (CheckBoxCounter != 0 && choiceValue.length === multipleChoiceCounter) {
    //     const data = isCheckBox.filter((item) => item === true);
    //     if (CheckBoxCounter === isCheckBox.length && data.length === CheckBoxCounter) {
    //       setButtonDisabled(false);
    //     } else {
    //       setButtonDisabled(true);
    //     }
    //   } else if (choiceValue.length === multipleChoiceCounter) {
    //     setButtonDisabled(false);
    //   } else {
    //     setButtonDisabled(true);
    //   }
    // }

    let array = [];
    compulsoryInput?.filter((item)=> 
      filledByUser?.filter((data)=>{
        if(data?.id === item?.id && data?.text !== ''){
          array.push(data?.id);
        }
      })
    )
    if(array?.length === compulsoryInput?.length && !isValid){
      setButtonDisabled(false);
    }
    else {
      setButtonDisabled(true);
    }
  }, [inputError, choiceValue, filledByUser, multipleChoiceCounter, checkBoxValue, isCheckBox]);

  const handleQuestionsList = (questions, i) => (text) => {
    let index = inputValue.findIndex((value) => value?.label === questions?.label);
    if (text) {
      if (inputValue.length > 0) {
        inputValue.find((item) => item.label === questions?.label);
        if (inputValue) inputValue[index].text = text;
      }
      setquestionsInputValue(text);
      inputError[index] = '';
      setInputError([...inputError]);
    } else {
      if (inputValue.length > 0) {
        inputValue.find((item) => item.label === questions?.Label);
        if (inputValue) inputValue[index].text = text;
      }
      setquestionsInputValue(text);
      inputError[index] = `Please enter ${questions?.label}`;
      setInputError([...inputError]);
    }
    setInputEnterByUserEnd(questions);
    setInputValue([...inputValue]);
  };

  const handleValue = (Label) => {
    const data = inputValue.find((item) => item.label === Label);
    if (data?.text) {
      return data?.text;
    }
    return '';
  };
  const handleTermsAndCondition = () => {
    sheetRef.current.open();
  };

  const handleSubmitTerms = async () => {
    const termsCondition = questionsList.find((item) => {
      return ['agree-to-terms-and-conditions', 'terms-and-conditions-question-ui'].includes(
        item?.question?.questionType?.slug
      );
    });
      if(termsCondition){
        const { questionValueId, questionId, id } = FilterQuestionId(
          userAnswers,
          termsCondition?.question?.id
        );
        setInputEnterByUserEnd(termsCondition?.question)
        await updateUserAnswer({
          variables: {
            formId,
            checkbox: true,
            text: 'true',
            userId: loggedInUserId,
            questionValueId,
            ownerId,
            id,
          },
        });
      }
      let unique: any = [...new Set(questionsList?.map((item) => item.pageNum))];
      if (unique?.length > currentPageNum + 1) {
        getFormQuestions(currentPageNum + 1);
      } else {
        await completeUserAction({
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
        callAnalytics('action item - form completed');
        if(stepData?.localeStrings?.richDescription || stepData?.image?.url || stepData?.localeStrings?.richCompletionConfirmation){
          navigation.replace('YardCongratsScreen', { stepData });
        }else{
          setSuccess(true);
        }
      }
  };

  const handleSubmit = async () => {
    await completeUserAction({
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
    callAnalytics('action item - form completed');
    if(stepData?.localeStrings?.richDescription || stepData?.image?.url || stepData?.localeStrings?.richCompletionConfirmation){
      navigation.replace('YardCongratsScreen', { stepData });
    }else{
      setSuccess(true);
    }  
  };

  const callAnalytics = (stringName) => {
    analytics.track(stringName, {
      actionTitle: title,
      actionItemDescription: stepData?.localeStrings?.description,
    });
    Segment.trackWithProperties(stringName, {
      actionTitle: title,
      actionItemDescription: stepData?.localeStrings?.description,
    });
  };

  const submitButton = () => {
    if (
      ['agree-to-terms-and-conditions'].includes(
        TermsAndCondition?.questionType?.slug
      )
    ) {
      handleTermsAndCondition();
    } else {
      let unique: any = [...new Set(questionsList?.map((item) => item.pageNum))];
      if (unique?.length > currentPageNum + 1) {
        getFormQuestions(currentPageNum + 1);
      } else {
        handleSubmit();
      }
    }
  };

  const submitButtonLable = () => {
    if (
      ['agree-to-terms-and-conditions'].includes(
        TermsAndCondition?.questionType?.slug
      )
    ) {
      return LanguageTranslation('NEXT', language[0]);
    } else {
      let unique: any = [...new Set(questionsList?.map((item) => item.pageNum))];
      if (unique?.length > currentPageNum + 1) {
        return LanguageTranslation('NEXT', language[0]);
      }
      return 'Submit';
    }
  };

  const getFormQuestions = (pageNumber: any) => {
    setLoadingData(true);
    if (questionsList.length > 0) {
      let multiplAndBoxArray: any = [];
      let isRequiredInput: any = [];
      let isRequired: any = [];
      setcurrentPageNum(pageNumber);
      let tempArray: any = [];
      let textQuestions: any = [];
      let pagesSepratingArray: any = [];
      let InputValueNew: any = [];
      let unique: any = [...new Set(questionsList?.map((item) => item.pageNum))];
      unique?.map((value) => {
        tempArray = [];
        questionsList?.filter((item) => {
          if (value === item.pageNum) {
            tempArray.push(item);
          }
        });
        pagesSepratingArray.push({ nodes: [...tempArray], complete: false });
      });
      setNeglectArray(
        pagesSepratingArray[pageNumber]?.nodes?.filter((item) =>
          [
            'agree-to-terms-and-conditions',
            'multiple-choice',
            'checkbox',
            'info-picture-whole-page',
            'terms-and-conditions-question-ui',
          ].includes(item?.question?.questionType?.slug)
            ? item?.question
            : null
        )
      );
      setVisibleInfoWhole(false);
      setVisibleCommitToCare(false);
      setCommitToCareAction(null);
      setInfoWholeImage(null);
      setTermsAndCondition(0)
      setQuestionsListLenght(pagesSepratingArray[pageNumber]?.nodes);
      pagesSepratingArray[pageNumber]?.nodes?.filter((item) => {
        if(item?.question?.isRequired){
          isRequired.push({id: item?.question?.id, isRequired: item?.question?.isRequired});
        }
        isRequiredInput.push({id: item?.question?.id, isRequired: item?.question?.isRequired});
        if (
          ['text', 'email', 'phone-number', 'numeric', 'signature', 'long-text'].includes(
            item?.question?.questionType?.slug.trim()
          )
        ) {
          textQuestions.push({ ...item?.question, questionPrompt: item?.question?.localeStrings?.questionPrompt, pageTitle: item?.pageTitle });
        }
        if (item?.question?.questionType?.slug === 'checkbox') {
          checkBoxValue.push({
            checked: false,
            label: item?.question?.label,
          });
          multiplAndBoxArray.push({ ...item, questionPrompt: item?.question?.localeStrings?.questionPrompt, pageTitle: item?.pageTitle });
          checkCount++;
        }
        if (
          ['agree-to-terms-and-conditions'].includes(
            item?.question?.questionType?.slug
          )
        ) {
          setTermsAndCondition({ ...item?.question, questionPrompt: item?.question?.localeStrings?.questionPrompt, pageTitle: item?.pageTitle });
        }
        if (item?.question?.questionType?.slug === 'multiple-choice' && item?.question?.template?.values?.nodes?.length > 0) {
          count++;
          multiplAndBoxArray.push({ ...item, questionPrompt: item?.question?.localeStrings?.questionPrompt, pageTitle: item?.pageTitle });
        }
        if(item?.question?.questionType?.slug === 'info-picture-whole-page'){
          setInfoWholeImage({ ...item, questionPrompt: item?.question?.localeStrings?.questionPrompt, pageTitle: item?.pageTitle });
          setVisibleInfoWhole(true);
        }
        if(item?.question?.questionType?.slug === 'terms-and-conditions-question-ui'){
          setCommitToCareAction({ ...item, questionPrompt: item?.question?.localeStrings?.questionPrompt, pageTitle: item?.pageTitle });
          setVisibleCommitToCare(true);
        }
        if (
          ['text', 'email', 'phone-number', 'numeric', 'signature', 'long-text'].includes(
            item?.question?.questionType?.slug.trim()
          )
        ) {
          InputValueNew.push({
            text: item?.question?.values?.nodes[0]?.text,
            label: item?.question?.label,
          });
        }
      });
      setChoiceValue([]);
      setInputError([]);
      setInputIsRequired(isRequiredInput);
      setCompulsoryInput(isRequired);
      setFilledByUser([]);
      setTempQuestionsList(multiplAndBoxArray);
      setTextQuestions(textQuestions);
      SetmultipleChoiceCounter(count);
      setCheckBoxCounter(checkCount);
      setCheckBoxValue(checkBoxValue);
      setInputValue(InputValueNew);
    }
    if (data?.userForms?.totalCount > 0) {
      setuserAnswers(data?.userForms?.nodes[0]?.userAnswers?.nodes);
      setUserFormId(data?.userForms?.nodes[0]?.id);
    } else {
      if (formId) {
        createUserForm({ variables: { formId } }).then((res) => {
          setUserFormId(res?.data?.createUserForm?.userForm?.id);
        });
      }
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

  const FilterQuestionId = (answer, id) => {
    const result = answer.find((item) => item.questionId === id);
    return result;
  };

  const validData = (label: any, text: any) => {
    let check = false;
    var mailformat = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,9})+$/;
    var phoneNumberPattern = /^\(?(\d{3})\)?[- ]?(\d{3})[- ]?(\d{4})$/;
    if (label === 'email' && text?.match(mailformat)) {
      check = true;
    } else if (label === 'phone-number' && phoneNumberPattern.test(text)) {
      check = true;
    } else if (label === 'text' || label === 'signature') {
      check = true;
    } else if (label === 'numeric') {
      check = true;
    }
    return check;
  };

  const onBlur = (answers, questions, i) => {
    const data = inputValue.find((item) => item.label === questions?.label);
    const { questionValueId, questionId, id } = FilterQuestionId(answers, questions?.id);
    if (questionsInputValue || data?.text) {
      if (
        questions?.questionType?.slug === 'email' ||
        questions?.questionType?.slug === 'text' ||
        questions?.questionType?.slug === 'numeric' ||
        questions?.questionType?.slug === 'signature' ||
        questions?.questionType?.slug === 'phone-number'
      ) {
        if (validData(questions?.questionType?.slug, data?.text)) {
          updateUserAnswer({
            variables: {
              formId,
              text: data?.text ?? questionsInputValue,
              userId: loggedInUserId,
              questionValueId,
              ownerId,
              id,
            },
          });
          setquestionsInputValue('');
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
  const handleMultipleItems = (id, ListItems, label, question, i) => {
    setVisible(true);
    setQuestionId(id);
    setquestionsInputValue(label);
    setQuestionIsRequired(question?.isRequired);
    setChoicelistItems([...ListItems]);
    setLabel(label);
  };

  const setInputEnterByUserEnd = (questions) => {
    let IdIs = questions?.id ?  questions?.id : QuestionId;
    let isRequiredFiled = questions?.isRequired ?  questions?.isRequired : QuestionIsRequired
    const data = inputValue.find((item) => item.label === questions?.label);
    const isInputAlready = filledByUser?.find((itemValue)=> itemValue?.id === IdIs);
    let inputIs = [{isRequired: isRequiredFiled, id: IdIs, text: data?.text ? data?.text : questionsInputValue}];
    const inputExistIndex = filledByUser?.findIndex(({id})=> id === IdIs)
    let combinedInput = [...inputIs, ...filledByUser];
    if(!isInputAlready){
      setFilledByUser([...combinedInput]);
    }else if(isInputAlready){
      filledByUser?.splice(inputExistIndex, 1, {isRequired: isRequiredFiled, id: IdIs, text: data?.text ? data?.text : questionsInputValue});
      setFilledByUser([...filledByUser]);
    }
  }

  const handleItemsValue = (item) => {
    setInputEnterByUserEnd(item);
    handleItems(item?.localeStrings?.text, label, userAnswers, QuestionId)
  };


  const handleItems = (text, Label, answers, questionsId) => {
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
      });
      const result = choiceValue.find(( item, i) => {
        if (item?.id === questionsId) {
          choiceValue[i].text = text;
          return Label;
        }
      });
      if (!result) {
        choiceValue.push({ text, label: Label ,id: QuestionId });
      }
      setChoiceValue([...choiceValue]);
    }
  };

  const choiceValuehandling = (question) => {
    if (choiceValue.length > 0) {
      const result = choiceValue.find((item) => item.id === question?.id);
      return result?.text;
    }
  };

  const CheckValuehandling = (Label) => {
    if (checkBoxValue.length > 0) {
      const result = checkBoxValue.find((item) => item.label === Label);
      return result?.checked ? 'checked' : 'unchecked';
    }
  };

  const handleCheckBox = (answers, questions, j) => {
    const { questionValueId, questionId, id } = FilterQuestionId(answers, questions?.id);
    const data: any = checkBoxValue.filter(({ checked, label }, i) => {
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
    });

    if (!data) {
      updateUserAnswer({
        variables: {
          formId,
          text: JSON.stringify(checkBoxValue[i].checked),
          userId: loggedInUserId,
          questionValueId,
          ownerId,
          id,
        },
      });
      choiceValue.push({ text, label: Label });
    }
    setCheckBoxValue([...checkBoxValue]);
  };

  const handleBackPress = () => {
    // if(currentPageNum >= 1 && !success){
    //   getFormQuestions(currentPageNum - 1)
    // }else{
      navigation.goBack();
    // }
  };

  return (
    <Screen style={{ backgroundColor: Colors.warmNeutralGround }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        {loadingData ? (
          <ActivityIndicator style={{ flex: 1 }} color={Colors.boldGreenGround} size="small" />
        ) : (
          <ScrollView style={styles.scrollView}>
            <Header showBackButton customBack={handleBackPress} titleStyle={styles.headerTitle} />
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
                {textQuestion.map((item, i) => {
                  const { questionOrder, question } = item;
                  const Error = inputError[i];
                  return (
                    <>
                      {item?.pageTitle && <Text style={styles.subTitle}>{item?.pageTitle}</Text>}
                      {item?.questionPrompt && <Text style={styles.questionPromptText}>{item?.questionPrompt}</Text>}
                      <TextInput
                        onBlur={() => onBlur(userAnswers, item, i)}
                        onSubmitEditing={() => onBlur(userAnswers, item, i)}
                        style={[styles.input, Typography.Bodyregular, { marginTop: 20 }]}
                        value={handleValue(item?.label)}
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
                          item?.questionType?.slug === 'phone-number' ? 'phone-pad' : 'default'
                        }
                        returnKeyType={Platform.OS === 'ios' ? 'next' : 'go'}
                        error={Error}
                        label={item?.localeStrings?.label}
                        onChangeText={handleQuestionsList(item, i)}
                      />
                      {Error ? (
                        <Text style={{ marginTop: 4, color: Colors.error }}>{Error || ''} </Text>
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
                    </>
                  );
                })}

                {tempQuestionsList.map((item, i) => {
                  const { questionOrder, question } = item;
                  const Error = inputError[i];
                  return (
                    <>
                      {question?.questionType?.slug === 'checkbox' ? (
                        <View style={styles.checked}>
                          <Checkbox.Android
                            onClick={() => handleCheckBox(userAnswers, question, i)}
                            isChecked={CheckValuehandling(question?.label)}
                            checkBoxColor={Colors.boldGreenGround}
                            style={styles.checkbox}
                          />
                          <Text
                            style={{
                              flex: 1,
                              flexWrap: 'wrap',
                              color: Colors.primaryGround900,
                              marginTop: 20,
                            }}
                          >
                            {question?.localeStrings?.questionPrompt}
                          </Text>
                        </View>
                      ) : null}

                      {question?.questionType?.slug === 'multiple-choice' ? (
                        <View>
                          {item?.pageTitle && (
                            <Text style={styles.subTitle}>{item?.pageTitle}</Text>
                          )}
                          {item?.questionPrompt && <Text style={styles.questionPromptText}>{item?.questionPrompt}</Text>}
                          <TouchableOpacity
                            onPress={() =>
                              handleMultipleItems(
                                question?.id,
                                question?.template?.values?.nodes,
                                question?.localeStrings?.label,
                                question,
                                i
                              )
                            }
                          >
                            <Text style={{marginBottom:3, marginTop:17}}>{question?.localeStrings?.label}</Text>
                            <Center style={{borderColor: Colors.primaryGround900, borderRadius:5, borderWidth:0.5, flexDirection:'row',paddingTop: 0, margin: 0,}}>
                              <Input
                                editable={false}
                                placeholder={`select ${question?.localeStrings?.label}`}
                                InputRightElement={<AntDesign style={{marginRight:13}} name="caretdown" size={12} color={Colors.primaryGround900} />}
                                onTouchStart={() =>
                                  handleMultipleItems(
                                    question?.id,
                                    question?.template?.values?.nodes,
                                    question?.localeStrings?.label,
                                    question,
                                    i
                                  )
                                }
                                style={{
                                  color: Colors.primaryGround900,
                                  marginTop: 10,
                                  fontSize:15,
                                  marginBottom: 10,
                                }}
                                value={choiceValuehandling(question)}
                              />
                            </Center>
                          </TouchableOpacity>
                          <Modal
                            animationType={'slide'}
                            transparent={false}
                            onRequestClose={() => setVisible(false)}
                            visible={visible}                            
                          >
                            <View
                              style={{
                                borderRadius: 20,
                                width: "100%",
                                height:'100%',
                              }}
                            >
                                <YardAvailableTrees 
                                  label={label}
                                  species={choiceListItems || []}
                                  setVisible={setVisible}
                                  onPress={(itemData) => handleItemsValue(itemData)}
                                />
                            </View>
                          </Modal>
                        </View>
                      ) : null}
                    </>
                  );
                })}
                {!commitToCareAction && !infoWholeImage ?
                <Button
                  disabled={buttonDisabled}
                  onPress={() => submitButton()}
                  style={[styles.ButtonTitle,{marginBottom:20}]}
                  label={submitButtonLable()}
                /> : null}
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
        {infoWholeImage &&
         <Modal
          animationType={'slide'}
          transparent={false}
          onRequestClose={() => setVisibleInfoWhole(false)}
          visible={visibleInfoWhole}                            
        >
          <View
            style={{
              borderRadius: 20,
              width: "100%",
              height:'100%',
            }}
          >
              <YardRightTree 
                infoData={infoWholeImage}
                setVisible={setVisibleInfoWhole}
                onPressBack={()=> handleBackPress()}
                onPress={handleSubmitTerms}
              />
          </View>
        </Modal>
        }

        {commitToCareAction &&
         <Modal
          animationType={'slide'}
          transparent={false}
          onRequestClose={() => setVisibleCommitToCare(false)}
          visible={visibleCommitToCare}                            
        >
          <View
            style={{
              borderRadius: 20,
              width: "100%",
              height:'100%',
            }}
          >
              <CommitCareScreen 
                commitToCareData={commitToCareAction}
                setVisible={setVisibleCommitToCare}
                onPressBack={()=> handleBackPress()}
                onPress={handleSubmitTerms}
              />
          </View>
        </Modal>
        }
      </KeyboardAvoidingView>
    </Screen>
  );
};

export default FormActionScreen;
