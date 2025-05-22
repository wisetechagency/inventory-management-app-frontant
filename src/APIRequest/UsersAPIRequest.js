import axios from "axios";
import {ErrorToast, SuccessToast} from "../helper/FormHelper";
import store from "../redux/store/store";
import {HideLoader, ShowLoader} from "../redux/state-slice/settings-slice";
import {getToken, setEmail, setOTP, setToken, setUserDetails} from "../helper/SessionHelper";
import {SetProfile} from "../redux/state-slice/profile-slice";
import {BaseURL} from "../helper/config";


const AxiosHeader={headers:{"token":getToken()}}

export async function LoginRequest(email,password){
   try {
    
       store.dispatch(ShowLoader())
      
       let URL=BaseURL+"/Login";
      
       let PostBody={"email":email,"password":password}
   
       let res =await axios.post(URL,PostBody);
     
    //    setToken(res.data['token']);
    //    debugger;
    //    setUserDetails(res.data['data']);

    setToken(res.data.data.token);
    setUserDetails(res.data.data.data); 
     
       SuccessToast("Login Success")
    
       store.dispatch(HideLoader())
   
       return true;
   }
   catch (e) {
       store.dispatch(HideLoader())
       ErrorToast("Invalid Email or Password")
       return  false;
   }
}




export async function RegistrationRequest(email,firstName,lastName,mobile,password,photo){
    try {
        store.dispatch(ShowLoader())
        let URL=BaseURL+"/Registration";
        let PostBody={email:email,firstName:firstName,lastName:lastName,mobile:mobile,password:password, photo:photo}
        let res=await axios.post(URL,PostBody)
        store.dispatch(HideLoader())
        if(res.status===200){
            if(res.data['status']==="fail"){
                if(res.data['data']['keyPattern']['email']===1){
                    ErrorToast("Email Already Exist")
                    return false;
                }
                else{
                    ErrorToast("Something Went Wrong")
                    return false;
                }
            }
            else {
                SuccessToast("Registration Success")
                return true;
            }
        }
        else{
            ErrorToast("Something Went Wrong")
            return  false;
        }
    }
    catch (e) {
        store.dispatch(HideLoader())
        ErrorToast("Something Went Wrong")
        return false;
    }
}

export async function GetProfileDetails(){
    try {
        store.dispatch(ShowLoader())
        let URL=BaseURL+"/ProfileDetails";
        let res=await axios.get(URL,AxiosHeader)
        store.dispatch(HideLoader())
        if(res.status===200){
            store.dispatch(SetProfile(res.data['data']))
        }
        else{
            ErrorToast("Something Went Wrong")
        }
    }
    catch (e){
        store.dispatch(HideLoader())
        ErrorToast("Something Went Wrong")
    }
}

export async function ProfileUpdateRequest(email,firstName,lastName,mobile,password,photo){
    try {
        store.dispatch(ShowLoader())
        let URL=BaseURL+"/ProfileUpdate";
        let PostBody={email:email,firstName:firstName,lastName:lastName,mobile:mobile,password:password,photo:photo}
        let UserDetails={email:email,firstName:firstName,lastName:lastName,mobile:mobile,photo:photo};
        let res=await axios.post(URL,PostBody,AxiosHeader);
        store.dispatch(HideLoader())
        if(res.status===200){
            SuccessToast("Profile Update Success")
            setUserDetails(UserDetails)
            return true;
        }
        else{
            ErrorToast("Something Went Wrong")
            return  false;
        }
    }
    catch (e){
        ErrorToast("Something Went Wrong")
        store.dispatch(HideLoader())
        return false;
    }

}

export async function RecoverVerifyEmailRequest(email){
    try {
        store.dispatch(ShowLoader())
        let URL=BaseURL+"/EmailVerify/"+email;
        let res=await axios.get(URL);
        store.dispatch(HideLoader())
        if(res.status===200){
            if(res.data['status']==="fail"){
                ErrorToast("No user found");
                return false;
            }
            else{
                setEmail(email)
                SuccessToast("A 6 Digit verification code has been sent to your email address. ");
                return true;
            }
        }
        else{
            ErrorToast("Something Went Wrong");
            return false;
        }
    }
    catch (e) {
        ErrorToast("Something Went Wrong")
        store.dispatch(HideLoader())
        return false;
    }
}

export async function RecoverVerifyOTPRequest(email,OTP){
    debugger;
    try {
        store.dispatch(ShowLoader());
        let URL=BaseURL+"/CodeVerify/"+email+"/"+OTP;
        let res=await axios.get(URL);
        store.dispatch(HideLoader())
        if(res.status===200){
            if(res.data['status']==="fail"){
                ErrorToast("Code Verification Fail");
                return false;
            }
            else{
                setOTP(OTP)
                SuccessToast("Code Verification Success");
                return true;
            }
        }
        else{
            ErrorToast("Something Went Wrong")
            return false;
        }
    }
    catch (e) {
        ErrorToast("Something Went Wrong")
        store.dispatch(HideLoader())
        debugger;
        return false;
    }
}

export async function RecoverResetPassRequest(email,OTP,password){
    

  
    store.dispatch(ShowLoader());
    let PostBody = {
        email: email,
        OTP: OTP,
        password: password,  // Ensure this is passed correctly
    };

    let URL = BaseURL + "/ResetPassword/" + email + "/" + OTP;

    return axios.post(URL, PostBody)  // Using POST method instead of GET
        .then((res) => {
            store.dispatch(HideLoader());
            console.log("Response:", res);  // Log the full response
            if (res.status === 200) {
                if (res.data['status'] === "fail") {
                    ErrorToast(res.data['message']);
                    return false;
                } else {
                    SuccessToast("Reset Password Success");
                    return true;
                }
            } else {
                ErrorToast("Something Went Wrong! (Server returned non-200 status)");
                return false;
            }
        })
        .catch((err) => {
            console.log("Error:", err);  // Log error details
            ErrorToast("Something Went Wrong!");  // Keep this as a fallback message
            store.dispatch(HideLoader());
            return false;
        });






















}