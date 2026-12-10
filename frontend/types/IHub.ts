export interface IHub {
    id: number;
    slug: string;
    label: string;
    url: string;
    anchor: string;
    sort_order: number;
    active: boolean;
    article_count?: number;
    created_at?: string;
    updated_at?: string;
}