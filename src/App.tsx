import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Sidebar from "./components/layout/Sidebar";
import Header from "./components/layout/Header";

import Dashboard from "./pages/Dashboard";
import Datasets from "./pages/Datasets";
import DatasetDetails from "./pages/DatasetDetails";

function Layout() {
  return (
    <div className="min-h-screen bg-slate-50">

      <Sidebar />

      <div className="ml-64">

        <Header />

        <main className="p-8">

          <Routes>

            <Route
              path="/"
              element={<Dashboard />}
            />

            <Route
              path="/datasets"
              element={<Datasets />}
            />

            <Route
              path="/datasets/:id"
              element={<DatasetDetails />}
            />

            <Route
              path="/analytics"
              element={<Navigate to="/datasets" replace />}
            />

            <Route
              path="/insights"
              element={
                <ComingSoon title="AI Insights" />
              }
            />

            <Route
              path="/automations"
              element={
                <ComingSoon title="Automations" />
              }
            />

            <Route
              path="*"
              element={<Navigate to="/" replace />}
            />

          </Routes>

        </main>

      </div>

    </div>
  );
}

function ComingSoon({
  title,
}: {
  title: string;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-10">

      <h1 className="text-2xl font-bold">
        {title}
      </h1>

      <p className="mt-3 text-slate-500">
        This module will be implemented in a later
        DataScope AI development phase.
      </p>

    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}