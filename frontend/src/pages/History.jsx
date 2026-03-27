import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import api from "../api/axios";
import AppShell from "../components/AppShell";
import Card from "../components/Card";
import ListRow from "../components/ListRow";
import SectionHeader from "../components/SectionHeader";
import { Section } from "../components/Layout";
import { formatDate, shorten } from "../utils/report";

export default function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadHistory() {
      try {
        const response = await api.get("/analysis/history");
        setHistory(response.data);
      } catch {
        setError("Unable to load resume history.");
      } finally {
        setLoading(false);
      }
    }

    loadHistory();
  }, []);

  return (
    <AppShell
      active="history"
      eyebrow="Previous Scans"
      title="Fast history view"
      description="Scan performance over time in a compact list built for quick comparison and reopening reports."
      actions={
        <Link to="/upload" className="rounded-[22px] border border-[#22D3EE]/25 bg-[#0e1826] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#142239]">
          Upload New Resume
        </Link>
      }
    >
      {loading ? <div className="py-20 text-center text-[#94A3B8]">Loading history...</div> : null}
      {!loading ? (
        <>
          {error ? <Card className="mb-4 p-4 text-sm text-white">{error}</Card> : null}
          {history.length === 0 ? (
            <Card className="p-10 text-center" hover={false}>
              <p className="text-xl font-medium">{error ? "History is unavailable right now." : "No analyses saved yet."}</p>
              <p className="mt-3 text-sm text-[#94A3B8]">
                {error ? "You can still upload a new resume and generate your next report." : "Upload your first resume to start building history."}
              </p>
            </Card>
          ) : null}
        </>
      ) : null}
      {!loading && history.length > 0 ? (
        <Section>
          <SectionHeader eyebrow="List View" title="Previous resume scans" description="Every row is optimized for fast scanning: score, name, role, date, action." />
          <div className="space-y-4">
            {history.map((item) => (
              <ListRow
                key={item._id}
                leading={
                  <div className="flex h-[74px] w-[74px] items-center justify-center rounded-full border border-[#22D3EE]/25 bg-[#0e1826] text-xl font-semibold text-white">
                    {item.overallScore}%
                  </div>
                }
                columns={[
                  <div key="name">
                    <p className="text-sm text-[#94A3B8]">Resume</p>
                    <p className="text-lg font-medium text-white">{shorten(item.fileName, 36)}</p>
                  </div>,
                  <div key="role">
                    <p className="text-sm text-[#94A3B8]">Role</p>
                    <p className="text-base text-white">{item.role}</p>
                  </div>,
                  <div key="date">
                    <p className="text-sm text-[#94A3B8]">Date</p>
                    <p className="text-base text-white">{formatDate(item.createdAt)}</p>
                  </div>,
                ]}
                action={
                  <Link to={`/report/${item._id}`} className="rounded-full border border-[#22D3EE]/25 px-5 py-3 text-sm font-medium text-[#67e8f9] transition hover:bg-[#0e1826]">
                    View Analysis
                  </Link>
                }
              />
            ))}
          </div>
        </Section>
      ) : null}
    </AppShell>
  );
}
