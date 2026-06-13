import { useState } from "react";
import SeverityBadge from "./SeverityBadge";

function PageTable({ pages }) {

    const [expanded, setExpanded] =
        useState(null);

    if (!pages.length) {
        return (
            <div className="bg-white rounded-xl shadow p-8 text-center text-gray-500">
                No pages found in this audit.
            </div>
        );
    }

    return (
        <div className="bg-white rounded-xl shadow overflow-hidden">

            <table className="w-full">

                <thead className="bg-gray-100">

                    <tr>

                        <th className="p-4 text-left">
                            URL
                        </th>

                        <th className="p-4 text-center">
                            Status
                        </th>

                        <th className="p-4 text-left">
                            Issues
                        </th>

                    </tr>

                </thead>

                <tbody>

                    {pages.map((page) => (

                        <>
                            <tr
                                key={page.url}
                                className="border-t cursor-pointer hover:bg-gray-50"
                                onClick={() =>
                                    setExpanded(
                                        expanded === page.url
                                            ? null
                                            : page.url
                                    )
                                }
                            >

                                <td className="p-4">

                                    <div className="flex items-center gap-2">

                                        <span>
                                            {expanded === page.url
                                                ? "▼"
                                                : "▶"}
                                        </span>

                                        <span className="break-all">
                                            {page.url}
                                        </span>

                                    </div>

                                </td>

                                <td className="p-4 text-center">

                                    <span
                                        className={`font-semibold ${
                                            page.status_code === 200
                                                ? "text-green-600"
                                                : "text-red-600"
                                        }`}
                                    >
                                        {page.status_code}
                                    </span>

                                </td>

                                <td className="p-4">

                                    <div className="flex flex-wrap gap-2">

                                        {page.issues.length ? (
                                            page.issues.map(
                                                (issue) => (
                                                    <SeverityBadge
                                                        key={issue}
                                                        issue={issue}
                                                    />
                                                )
                                            )
                                        ) : (
                                            <span className="text-green-600">
                                                No Issues
                                            </span>
                                        )}

                                    </div>

                                </td>

                            </tr>

                            {expanded === page.url && (

                                <tr>

                                    <td
                                        colSpan={3}
                                        className="bg-gray-50 p-6"
                                    >

                                        <div className="grid md:grid-cols-5 gap-4">

                                            <MetricCard
                                                title="Title Length"
                                                value={page.metrics?.title_length ?? "-"}
                                            />

                                            <MetricCard
                                                title="Meta Length"
                                                value={page.metrics?.meta_description_length ?? "-"}
                                            />

                                            <MetricCard
                                                title="H1 Count"
                                                value={page.metrics?.h1_count ?? "-"}
                                            />

                                            <MetricCard
                                                title="Page Size"
                                                value={`${page.metrics?.page_size_kb ?? "-"} KB`}
                                            />

                                            <MetricCard
                                                title="Internal Links"
                                                value={page.metrics?.internal_links_count ?? "-"}
                                            />

                                        </div>

                                    </td>

                                </tr>

                            )}

                        </>
                    ))}

                </tbody>

            </table>

        </div>
    );
}

function MetricCard({
    title,
    value,
}) {
    return (
        <div className="bg-white rounded-lg p-4 border">

            <p className="text-gray-500 text-sm">
                {title}
            </p>

            <p className="text-xl font-bold mt-2">
                {value}
            </p>

        </div>
    );
}

export default PageTable;