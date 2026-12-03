export interface IFrontPageMapper {
    topHeader: string;
    header: string;
    frontPageBody: string;
    cards: Array<IFrontPageCard>
}

interface IFrontPageCard {
    title: string,
    description: string,
    footer: string
}

export interface IResourceMapper {
    primary_key: string;
    title: string;
    description: string;
    footer: string;
    resource_elements?: string;
}

export interface ITagMapper {
    title: string
}