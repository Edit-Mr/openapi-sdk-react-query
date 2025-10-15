// 輕量 SDK 入口：調整 OpenAPI 設定，並 re-export 產生的服務
import { OpenAPI } from "./generated"; // codegen 會產生這個
export * from "./generated"; // 匯出所有 models/services

// 提供一個簡單的 configure API，讓前端設定 baseURL / token
export type SdkConfig = {
    baseUrl?: string;
    getToken?: () => string | Promise<string>;
    withCredentials?: boolean;
};

export function configureSDK(cfg: SdkConfig) {
    if (cfg.baseUrl) OpenAPI.BASE = cfg.baseUrl;
    if (cfg.withCredentials !== undefined) OpenAPI.WITH_CREDENTIALS = cfg.withCredentials;
    if (cfg.getToken) {
        OpenAPI.TOKEN = async () => await cfg.getToken!();
    }
}
