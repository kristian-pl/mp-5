import getCollection, { URLS_COLLECTION } from "@/lib/mongodb";

type ShortUrlData = {
    id: string;
    alias: string;
    url: string;
};

export default async function getUrlByAlias(alias: string):
    Promise<ShortUrlData | null> {
    const urlsCollection = await getCollection(URLS_COLLECTION);
    console.log("searching for alias:", alias); //debug msg
    const data = await urlsCollection.findOne({ alias: alias });
    console.log("found data:", data);

    if (data === null) {
        return null;
    }

    return {
        id: data._id.toHexString(),
        alias: data.alias,
        url: data.url,
    };
}