"use client";
import React, { useState } from "react";
import Link from "next/link";

const Page = () => {
    const [url, seturl] = useState("");
    const [shorturl, setshorturl] = useState("");
    const [generated, setGenerated] = useState("");

    const generate = () => {
        const myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/json");

        const raw = JSON.stringify({
            url: url,
            shorturl: shorturl,
        });

        const requestOptions = {
            method: "POST",
            headers: myHeaders,
            body: raw,
            redirect: "follow",
        };

        fetch("/api/generate", requestOptions)
            .then((response) => response.json())
            .then((result) => {
                setGenerated(`${process.env.NEXT_PUBLIC_HOST}/${shorturl}`);
                seturl("");
                setshorturl("");
                console.log(result);
                alert(result.message);
            })
            .catch((error) => console.error(error));
    };

    return (
        <div className="flex flex-col items-center justify-center my-16 bg-gray-950 text-white px-4">
            <div className="bg-gray-900 p-8 rounded-2xl shadow-xl w-full max-w-md space-y-6 border border-gray-800">
                <h2 className="text-3xl font-semibold text-center text-blue-400">
                    Shorten Your URL
                </h2>
                <p className="text-center text-gray-400 text-sm">
                    Paste your long URL and create a custom short link instantly.
                </p>

                <div className="space-y-4">
                    <input
                        value={url}
                        onChange={(e) => seturl(e.target.value)}
                        type="text"
                        placeholder="Enter your long URL"
                        className="w-full px-4 py-3 rounded-lg bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                    />
                    <input
                        value={shorturl}
                        onChange={(e) => setshorturl(e.target.value)}
                        type="text"
                        placeholder="Enter preferred short URL (optional)"
                        className="w-full px-4 py-3 rounded-lg bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                    />
                </div>

                <button
                    onClick={generate}
                    className="w-full mt-4 py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg transition-all duration-300 shadow-md hover:shadow-blue-500/50"
                >
                    Generate Short Link
                </button>
            </div>

            {generated && (
                <>
                    <span className="font-bold text-lg text-white mt-6">Your Link: </span>
                    <code className="text-blue-400 mt-2">
                        <Link target="_blank" href={generated}>
                            {generated}
                        </Link>
                    </code>
                </>
            )}
        </div>
    );
};

export default Page;
