export interface IFrontpageDbData {
    primary_key: string;
    top_header: string;
    header: string;
    front_page_body: string;
}

export interface IResourceDbData {
    primary_key: string;
    title: string;
    description: string;
    footer: string;
    resource_elements: string;
}

export interface ITagDbData {
    primary_key: string;
    title: string;
}