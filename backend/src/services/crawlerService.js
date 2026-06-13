import axios from 'axios';
import * as cheerio from 'cheerio';

export const crawlWebsite = async (websiteUrl) => {
    const visited = new Set();

    try {
        const response = await axios.get(websiteUrl);

        const $ = cheerio.load(response.data);

        const baseUrl = new URL(websiteUrl);

        visited.add(websiteUrl);

        $('nav a').each((_, element) => {
            const href = $(element).attr('href');

            if (!href) return;

            try {
                const absoluteUrl = new URL(
                    href,
                    websiteUrl
                );

                if (
                    absoluteUrl.hostname ===
                    baseUrl.hostname
                ) {
                    visited.add(
                        absoluteUrl.toString()
                    );
                }
            } catch {}
        });

        return Array.from(visited);
    } catch {
        return [websiteUrl];
    }
};