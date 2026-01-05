import { toast } from "react-toastify";

export function AppAlert(status: null | undefined | number, text: string) {
  switch (status) {
    case 200:
      return toast.success(text);
    case 400:
    case 403:
      return toast.warn(text);
    case 401:
    case 409:
    case 500:
    case 405:
      return toast.error(
        text || "error occurred, please contact system administrator"
      );
    case 404:
      return;
    case 503:
      return toast.warn("Internal error");
    default:
      return;
  }
}
