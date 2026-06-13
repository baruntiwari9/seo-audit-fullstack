import Audit from '../models/Audit.js';

import { crawlWebsite }
    from '../services/crawlerService.js';

import { analyzePage }
    from '../services/seoService.js';

export const startAudit = async (
    req,
    res
) => {
    try {
        const { url } = req.body;

        if (!url) {
            return res.status(400).json({
                message: 'URL is required'
            });
        }

        const pagesToAudit =
            await crawlWebsite(url);

        const pageResults =
            await Promise.all(
                pagesToAudit.map(
                    analyzePage
                )
            );

        const summary = {
            missing_titles:
                pageResults.filter(
                    (page) =>
                        page.issues.includes(
                            'TITLE_MISSING'
                        )
                ).length,

            multiple_h1:
                pageResults.filter(
                    (page) =>
                        page.metrics.h1_count >
                        1
                ).length,

            noindex_pages:
                pageResults.filter(
                    (page) =>
                        page.issues.includes(
                            'NOINDEX_PAGE'
                        )
                ).length,

            non_200_pages:
                pageResults.filter(
                    (page) =>
                        page.status_code !==
                        200
                ).length
        };

        const audit =
            await Audit.create({
                url,

                summary,

                pages: pageResults
            });

        return res.status(201).json({
            audit_id: audit._id
        });
    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message:
                'Failed to run audit'
        });
    }
};

export const getAudit = async (
    req,
    res
) => {
    try {
        const audit =
            await Audit.findById(
                req.params.auditId
            );

        if (!audit) {
            return res.status(404).json({
                message:
                    'Audit not found'
            });
        }

        return res.json(audit);
    } catch {
        return res.status(500).json({
            message:
                'Failed to fetch audit'
        });
    }
};