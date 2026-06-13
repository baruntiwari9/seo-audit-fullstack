import React from "react";
import { Routes, Route } from "react-router-dom";

import StartAudit from "./pages/StartAudit";
import AuditOverview from "./pages/AuditOverview";

function App() {
    return (
        <Routes>
            <Route path="/" element={<StartAudit />} />
            <Route
                path="/audit/:auditId"
                element={<AuditOverview />}
            />
        </Routes>
    );
}

export default App;