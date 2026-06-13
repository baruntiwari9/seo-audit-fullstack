import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

function StartAudit() {
    const [url, setUrl] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const navigate = useNavigate();

    const handleAudit = async (e) => {
        e.preventDefault();

        if (!url.trim()) {
            setError('Please enter a valid URL');
            return;
        }

        try {
            setLoading(true);
            setError('');

            const { data } = await api.post('/audit', {
                url,
            });

            navigate(`/audit/${data.audit_id}`);
        } catch {
            setError('Failed to start audit');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-xl">

                <h1 className="text-4xl font-bold text-center mb-3">
                    SEO Audit Tool
                </h1>

                <p className="text-gray-500 text-center mb-8">
                    Analyze your website for technical SEO issues
                </p>

                <form onSubmit={handleAudit}>

                    <input
                        type="text"
                        placeholder="https://example.com"
                        value={url}
                        onChange={(e) =>
                            setUrl(e.target.value)
                        }
                        className="w-full border rounded-lg px-4 py-3 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    {error && (
                        <p className="text-red-500 mb-4">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
                    >
                        {loading
                            ? 'Running Audit...'
                            : 'Run Audit'}
                    </button>

                </form>

            </div>
        </div>
    );
}

export default StartAudit;