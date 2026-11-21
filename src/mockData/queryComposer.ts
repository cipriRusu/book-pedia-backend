import { IResourceDbData } from "../interfaces/IDbData";
import { ASCENDING_ORDER, DESCENDING_ORDER, INNER_JOIN_RESOURCE_TAGS_QUERY, ORDER_STATEMENT, RESOURCE_TITLE, SET_PARAMS_BY_COUNT, TAG_TITLE, WHERE_STATEMENT } from "./queries";
import { tagParser } from "./utils";
import { Database } from 'better-sqlite3';

export const queryComposer = (db: Database, tagQuery: String, sortQuery: String): IResourceDbData[] => {
    //TODO: Refactor after several filters get applied.
    let query: string = '';

    query = query.concat(INNER_JOIN_RESOURCE_TAGS_QUERY);

    let parsedTags: String[] = tagParser(tagQuery ?? '');

    if (parsedTags.length > 0) {
        query = query.concat(WHERE_STATEMENT);
        query = query.concat(TAG_TITLE);
        query = query.concat(SET_PARAMS_BY_COUNT(parsedTags));
    }

    if(sortQuery) {
        query = query.concat(ORDER_STATEMENT);
        query = query.concat(RESOURCE_TITLE);

        if(sortQuery === 'asc') query = query.concat(ASCENDING_ORDER);
        if(sortQuery === 'desc') query = query.concat(DESCENDING_ORDER);
    }

    return db.prepare(query).all(parsedTags) as IResourceDbData[]
}