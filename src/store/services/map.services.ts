import axios from "axios";

export class MapServices {
  public static GetBerlinStations() {
    return axios.get("https://gist.githubusercontent.com/neysidev/bbd40032f0f4e167a1e6a8b3e99a490c/raw");
  }
}
