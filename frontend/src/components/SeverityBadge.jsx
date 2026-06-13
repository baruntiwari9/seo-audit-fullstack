import React from 'react';

function SeverityBadge({ issue }) {

    const criticalIssues = [
        "TITLE_MISSING",
        "PAGE_UNREACHABLE",
        "NON_200_PAGE"
    ];

    const warningIssues = [
        "INVALID_H1_COUNT",
        "CANONICAL_MISSING",
        "META_DESCRIPTION_INVALID",
        "TITLE_LENGTH_INVALID"
    ];

    let styles =
        "bg-green-100 text-green-700";

    if (criticalIssues.includes(issue)) {
        styles =
            "bg-red-100 text-red-700";
    } else if (
        warningIssues.includes(issue)
    ) {
        styles =
            "bg-yellow-100 text-yellow-700";
    }

    return (
        <span
            className={`px-2 py-1 rounded text-xs font-medium ${styles}`}
        >
            {issue}
        </span>
    );
}

export default SeverityBadge;