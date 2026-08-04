import toast from "react-hot-toast";

const CONFIG = { position: "top-right", duration: 3000 };

const toastHelper = {
  success: (message, options = {}) =>
    toast.success(message, { ...CONFIG, ...options }),
  error: (message, options = {}) =>
    toast.error(message, { ...CONFIG, ...options }),
};

export default toastHelper;
