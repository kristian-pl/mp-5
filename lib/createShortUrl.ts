"use server";

import getCollection, { URLS_COLLECTION } from "@/lib/mongodb";

type ShortUrl = {
    id: string;
    alias: string;
    url: string;
};

export default async function createShortUrl(
    alias: string,
    url: string
): Promise<{ data?: ShortUrl; error?: string }> {
    const trimmedAlias = alias.trim();
    const trimmedUrl = url.trim();

    if (!trimmedAlias || !trimmedUrl) {
        return { error: "Alias and URL are required." };
    }

    let parsedUrl: URL;

    try {
        parsedUrl = new URL(trimmedUrl);
    } catch {
        return { error: "Invalid URL." };
    }

    if (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:") {
        return { error: "URL must start with http:// or https://." };
    }

    const urlsCollection = await getCollection(URLS_COLLECTION);

    const existingAlias = await urlsCollection.findOne({ alias: trimmedAlias });

    if (existingAlias) {
        return { error: "That alias is already taken." };
    }

    const newEntry = {
        alias: trimmedAlias,
        url: trimmedUrl,
    };
    console.log("saving:", newEntry); //debug msg
    const res = await urlsCollection.insertOne(newEntry);

    if (!res.acknowledged) {
        return { error: "Failed to create short URL." };
    }

    return {
        data: {
            id: res.insertedId.toHexString(),
            alias: trimmedAlias,
            url: trimmedUrl,
        },
    };
}