const firebaseConfig = {
  apiKey: "AIzaSyD2rw3cOhiB8OSykO65T8bOPpuQcokXFOw",
  authDomain: "sign-up-form-6f7d3.firebaseapp.com",
  projectId: "sign-up-form-6f7d3",
  storageBucket: "sign-up-form-6f7d3.firebasestorage.app",
  messagingSenderId: "701617328498",
  appId: "1:701617328498:web:b92069c2c606343854cdeb"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();



const form = document.getElementById('form')
const firstname = document.getElementById('firstname')
const email = document.getElementById('email')
const password = document.getElementById('password')
const repeatPassword = document.getElementById('repeat-password')
const errorMessage = document.getElementById('error-msg')

const isSignup = firstname !== null;

form.addEventListener("submit", (e) => {
    e.preventDefault();

let errors = isSignup ? getSignupFormErrors() : getLoginFormErrors();
   

if(errors.length > 0) {
     Swal.fire({
    title: "Error!",
    text: errors.join(". "),
    icon: "error",
    confirmButtonText: "OK"
    });
        
    return;
}

   
   if (isSignup) {
        
    db.collection("users").add({
      firstname: firstname.value,
      email: email.value,
      password: password.value,
      createdAt: new Date()
    })
        .then(() => {
            Swal.fire({
            title: "SignUp Successful!",
            icon: "success",
            confirmButtonText: "OK"
            });
            form.reset();
        })
        .catch(error => {
             Swal.fire({
             title: "Error!",
             text: error.message,
             icon: "error",
             confirmButtonText: "OK"
            });
        });

    }  else {

        db.collection("loginAttempts").add({
          email: email.value,
          loginTime: new Date()
        })
        .then(() => {
            Swal.fire({
                title: "Login Successful!",
                icon: "success",
                confirmButtonText: "OK"
            });
            form.reset();
        })
        .catch(error => {
         Swal.fire({
                    title: "Error!",
                    text: error.message,
                    icon: "error",
                    confirmButtonText: "OK"
                });

        });
    }
}); 

function getSignupFormErrors () {
   let errors = [];

  if (firstname.value === "" ) {
    errors.push('Firstname is required')
    firstname.parentElement.classList.add('incorrect')
  } 
  if (email.value === "" ) {
    errors.push('Email is required')
    email.parentElement.classList.add('incorrect')
  } 
  if (password.value === "" ) {
    errors.push('Password is required')
    password.parentElement.classList.add('incorrect')
  }
  
  if (password.value.length < 8) {
    errors.push('Password must have at Least 8 characters')
    password.parentElement.classList.add('incorrect')
  }

  if (repeatPassword.value !== password.value) {
    errors.push('Password does not match repeated')
    password.parentElement.classList.add('incorrect')    
    repeatPassword.parentElement.classList.add('incorrect')

  }

  return errors;
}
function getLoginFormErrors() {
   let errors = [];
     if (email.value === "" ) {
    errors.push('Email is required')
    email.parentElement.classList.add('incorrect')
  } 
  if (password.value === "" ) {
    errors.push('Password is required')
    password.parentElement.classList.add('incorrect')
  }
   return errors;
}

const allInputs = [firstname, email, password, repeatPassword].filter(x => x);
allInputs.forEach(input => {
    input.addEventListener("input", () => {
    input.parentElement.classList.remove("incorrect");
    });
});