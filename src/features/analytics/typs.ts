
export type LanguagesResponse = Record<string, number>;

export interface RepoParams {
    owner: string;
    repo: string;
}

export interface UserDataType {
    name: string
    description: string
    full_name: string
    subscribers_count: number
    network_count: number
    homepage: string
    watchers_count: number
    language: string
    open_issues_count: number
    owner: {
        html_url: string
        avatar_url: string
    }
    license: {
        name: string
        key: string
    }
}

export interface ActivityType {
    total: number
    week: number
    days: number[]
}

interface typeObj {
    owner: {
        login: string
    }
    name: string
    full_name: string
    id?: number
}
export interface SearchType {
    items: typeObj[]
}

export interface ContriButionDataType {
    login: string
    id: number
    avatar_url: string
    contributions: number
    html_url: string
} 