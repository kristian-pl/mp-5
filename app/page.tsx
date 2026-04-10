"use client";

import createShortUrl from "@/lib/createShortUrl";
import { Button, TextField } from "@mui/material";
import { useState } from "react";

export default function Home() {
    const [alias, setAlias] = useState("");
    const [url, setUrl] = useState("");
    const [error, setError] = useState("");
    const [shortUrl, setShortUrl] = useState("");

    return (
        <main className="min-h-screen flex items-center justify-center">
            <div className="w-96 rounded-xl p-4 bg-sky-400">
                <h1 className="text-2xl font-bold text-center mb-4">URL Shortener</h1>

                <form
                    onSubmit={(e) => {
                        e.preventDefault();

                        setError("");
                        setShortUrl("");

                        createShortUrl(alias, url)
                            .then((result) => {
                                if (result.error) {
                                    setError(result.error);
                                    return;
                                }

                                const generatedShortUrl = `${window.location.origin}/r/${result.data?.alias}`;
                                setShortUrl(generatedShortUrl);
                                setAlias("");
                                setUrl("");
                            })
                            .catch((err) => console.error(err));
                    }}
                >
                    <TextField
                        variant="filled"
                        sx={{ backgroundColor: "white", width: "100%" }}
                        label="Alias"
                        value={alias}
                        onChange={(e) => setAlias(e.target.value)}
                    />

                    <TextField
                        variant="filled"
                        sx={{ backgroundColor: "white", width: "100%", marginTop: "1rem" }}
                        label="URL"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                    />

                    <div className="w-full flex justify-center mt-4">
                        <Button type="submit" variant="contained" sx={{ width: "80px" }}>
                            Create
                        </Button>
                    </div>
                </form>

                {error && <p className="mt-4 text-red-700">{error}</p>}

                {shortUrl && (
                    <p className="mt-4 break-words">
                        Short URL:{" "}
                        <a href={shortUrl} className="underline text-white">
                            {shortUrl}
                        </a>
                    </p>
                )}
            </div>
        </main>
    );
}