import axios from 'axios';

export interface AppInfo {
    appId: string,
    appName: string,
    appSources: string[],
    category: string
}

export interface AppData {
    appRows: AppInfo[],
    totalCount: number
}

export interface AppsRequestData {
    appName: string, 
    category: string, 
    pageNumber: number, 
    pageSize: number
}

const API_BASE_URL = 'https://recotest.pythonanywhere.com/';

const instance = axios.create({
    baseURL: API_BASE_URL,
    timeout: 1000,
});

export const getApps = async (body: AppsRequestData): Promise<AppData> => {

    const res = await instance.put("/api/v1/app-service/get-apps", body)
    return res.data
}