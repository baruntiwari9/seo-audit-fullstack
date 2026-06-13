import axios from 'axios';
import * as cheerio from 'cheerio';

export const analyzePage = async (url) => {
    try {
        const response = await axios.get(url);

        const html = response.data;

        const $ = cheerio.load(html);

        const title = $('title').text().trim();

        const metaDescription =
            $('meta[name="description"]').attr('content') || '';

        const h1Count = $('h1').length;

        const canonical = $('link[rel="canonical"]').attr('href');

        const noindex = $('meta[name="robots"]')
            .attr('content')
            ?.toLowerCase()
            .includes('noindex');

        const internalLinks = $('a[href]').length;

        const pageSizeKB =
            Buffer.byteLength(html, 'utf8') / 1024;

        const issues = [];

        if (!title) {
            issues.push('TITLE_MISSING');
        }

        if (title.length < 30 || title.length > 65) {
            issues.push('TITLE_LENGTH_INVALID');
        }

        if (!metaDescription) {
            issues.push('META_DESCRIPTION_MISSING');
        }

        if (
            metaDescription.length < 70 ||
            metaDescription.length > 160
        ) {
            issues.push('META_DESCRIPTION_INVALID');
        }

        if (h1Count !== 1) {
            issues.push('INVALID_H1_COUNT');
        }

        if (!canonical) {
            issues.push('CANONICAL_MISSING');
        }

        if (noindex) {
            issues.push('NOINDEX_PAGE');
        }

        if (pageSizeKB > 2048) {
            issues.push('PAGE_TOO_LARGE');
        }

        return {
            url,
            status_code: response.status,

            issues,

            metrics: {
                title_length: title.length,

                meta_description_length:
                    metaDescription.length,

                h1_count: h1Count,

                page_size_kb: Math.round(pageSizeKB),

                internal_links_count: internalLinks
            }
        };
    } catch (error) {
        return {
            url,

            status_code:
                error.response?.status || 500,

            issues: ['PAGE_UNREACHABLE'],

            metrics: {}
        };
    }
};