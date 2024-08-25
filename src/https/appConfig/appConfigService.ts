import { AppConfigResponse } from "@/types/api/internal/app-config";
import { httpClient } from "../httpClient";

class AppConfigService {
  async getAppConfig(): Promise<AppConfigResponse> {
    const res = await httpClient.post<AppConfigResponse>("/api/app-config");

    if (!res.data) {
      throw new Error("Failed to fetch app config");
    }

    if (res.data.code !== "0000") {
      throw new Error(res.data.message);
    }

    return res.data;
  }
}

const appConfigService = new AppConfigService();
export default appConfigService;
