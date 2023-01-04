import firebase from 'firebase/compat/app';
import 'firebase/compat/auth';
import 'firebase/compat/firestore';

const firebaseConfige = {
    apiKey: "",
    appId: "502763768214419",
    authDomain: "",
    projectId: "",
    storageBucket: "",
    messagingSenderId: "",
    mesurementId: "",
}

if(!firebase?.apps?.length){
    firebase?.initializeApp(firebaseConfige);
}

export { firebase };
