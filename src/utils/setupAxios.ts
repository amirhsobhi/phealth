import axios, { AxiosError } from "axios";
import { AppAlert } from ".";

interface IErrorType {
  errorType: string;
  message: string;
  statusCode: number;
  timestamp: number;
}

export default function setupAxios(): void {
  // should be applied whenever we have unified api endpoint
  // axios.defaults.baseURL = API_BASEURL;
  axios.defaults.timeout = 60000;
  axios.defaults.headers.common["Content-Security-Policy"] =
    "default-src 'self'";
  axios.defaults.headers.common["Referrer-Policy"] = "no-referrer";  

  axios.interceptors.request.use(async config => {
    // we'll handle token here if the app has authentication
    return config;
  });

  axios.interceptors.response.use(
    (response) => response,
    async function (error: AxiosError<IErrorType>) {
      if (error.response?.status) {
        AppAlert(error.response?.status, error.response?.data.message ?? "error occurred");
      }
    }
  );
}
