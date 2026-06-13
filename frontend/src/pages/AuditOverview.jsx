import React, {
    useEffect,
    useState,
} from "react";

import { useParams }
    from "react-router-dom";

import api
    from "../services/api";

import SummaryCard
    from "../components/SummaryCard";

import PageTable
    from "../components/PageTable";

import Header
    from "../components/Header";

import LoadingSpinner
    from "../components/LoadingSpinner";

function AuditOverview() {

    const { auditId } =
        useParams();

    const [audit, setAudit] =
        useState(null);

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState("");

    useEffect(() => {
        fetchAudit();
    }, []);

    const fetchAudit =
        async () => {

            try {

                setLoading(true);

                const { data } =
                    await api.get(
                        `/audit/${auditId}`
                    );

                setAudit(data);

            } catch (err) {

                setError(
                    "Failed to load audit results."
                );

            } finally {

                setLoading(false);

            }
        };

    if (loading) {
        return (
            <>
                <Header />
                <LoadingSpinner />
            </>
        );
    }

    if (error) {
        return (
            <>
                <Header />

                <div className="text-center py-20">

                    <h2 className="text-red-600 text-xl">
                        {error}
                    </h2>

                </div>
            </>
        );
    }

    if (!audit) {
        return (
            <>
                <Header />

                <div className="text-center py-20">

                    <h2 className="text-gray-600 text-xl">
                        No audit data found.
                    </h2>

                </div>
            </>
        );
    }

    return (
        <>
            <Header />

            <div className="min-h-screen bg-gray-50 p-6">

                <div className="max-w-7xl mx-auto">

                    <h1 className="text-4xl font-bold mb-2">
                        Audit Results
                    </h1>

                    <p className="text-gray-500 mb-8 break-all">
                        {audit.url}
                    </p>

                    <div className="grid md:grid-cols-5 gap-6 mb-10">

                        <SummaryCard
                            title="Total Pages"
                            value={audit.pages.length}
                            color="border-green-500"
                        />

                        <SummaryCard
                            title="Missing Titles"
                            value={audit.summary.missing_titles}
                            color="border-red-500"
                        />

                        <SummaryCard
                            title="Multiple H1"
                            value={audit.summary.multiple_h1}
                            color="border-yellow-500"
                        />

                        <SummaryCard
                            title="Noindex Pages"
                            value={audit.summary.noindex_pages}
                            color="border-blue-500"
                        />

                        <SummaryCard
                            title="Non-200 Pages"
                            value={audit.summary.non_200_pages}
                            color="border-purple-500"
                        />

                    </div>

                    <PageTable
                        pages={audit.pages}
                    />

                </div>

            </div>
        </>
    );
}

export default AuditOverview;