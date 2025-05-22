import { toast } from "react-toastify";

let EmailRegx = /\S+@\S+\.\S+/;
let MobileRegx = /(^(\+88|0088)?(01){1}[3456789]{1}(\d){8})$/;
class FormHelper {
    IsEmpty(value) {
        return value.length === 0;
    }
    IsMobile(value){
        return MobileRegx.test(value);
    }
    IsEmail(value) {
        return !EmailRegx.test(value);
    }
    ErrorToast(msg) {
        toast.error(msg, {
            position: "top-right", // You can change the position here
            autoClose: 5000, // Auto close after 5 seconds
            style: {
              backgroundColor: "#ff4d4d", // Red background for error
              color: "#fff", // White text
              borderRadius: "8px", // Rounded corners
              fontSize: "16px", // Font size
            },
        });
    }
    SuccessToast(msg) {
        toast.success(msg, {
            position: "top-right", // You can change the position here
            autoClose: 5000, // Auto close after 5 seconds
            style: {
              backgroundColor: "#4caf50", // Green background for success
              color: "#fff", // White text
              borderRadius: "8px", // Rounded corners
              fontSize: "16px", // Font size
            },
        });
    }
    getBase64(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve(reader.result);
            reader.onerror = (error) => reject(error);
        });
    }
}
export const {IsEmpty, IsMobile, IsEmail, ErrorToast, getBase64, SuccessToast} = new FormHelper();