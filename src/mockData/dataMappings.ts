import { IFrontpageDbData, ITagDbData } from "../interfaces/IDbData";
import { IResourceDbData } from "../interfaces/IDbData";
import { IFrontPageMapper, IResourceMapper, ITagMapper } from "../interfaces/IMapper";

export const frontPageMapper = (dbData: IFrontpageDbData, resources: IResourceDbData[]): IFrontPageMapper | null => {
    return {
        "topHeader": dbData.top_header,
        "header": dbData.header,
        "frontPageBody": dbData.front_page_body,
        "cards": resources.map((resource: IResourceDbData) => {
            return { ...resource, content: resource.description }
        })
    }
}

export const resourceMapper = (dbData: IResourceDbData): IResourceMapper | null => {
    return {
        "primary_key": dbData.primary_key,
        "title": dbData.title,
        "description": dbData.description,
        "footer": dbData.footer,
        "resource_elements": dbData.resource_elements
    }
}

export const resourcesMapper = (dbData: IResourceDbData[]): IResourceMapper[] | null => dbData.map((value: IResourceDbData) => {
    return {
        "primary_key": value.primary_key,
        "title": value.title,
        "description": value.description,
        "footer": value.footer
    }
})

export const tagsMapper = (dbData: ITagDbData[]): ITagMapper[] | null => dbData.map((value: ITagDbData) => {
    return {
        title: value.title
    }
})