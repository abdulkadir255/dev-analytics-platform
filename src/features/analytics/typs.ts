
export type LanguagesResponse = Record<string, number>;

export interface RepoParams {
    owner: string;
    repo: string;
}

export interface UserDataType {
    name: string
    description: string
    subscribers_count: number
    network_count: number
    homepage: string
    watchers_count: number
    language: string
    open_issues_count: number
}

export interface ActivityType {
    total: number
    week: number
    days: number[]
}