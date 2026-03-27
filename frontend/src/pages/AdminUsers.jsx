import { useEffect, useState } from "react";

import api from "../api/axios";
import AppShell from "../components/AppShell";
import Card from "../components/Card";
import { Grid } from "../components/Layout";
import SectionHeader from "../components/SectionHeader";
import { formatDate } from "../utils/report";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadUsers() {
      try {
        const response = await api.get("/auth/admin/users");
        setUsers(response.data.users || []);
      } catch (requestError) {
        setError(requestError.response?.data?.message || "Unable to load users.");
      } finally {
        setLoading(false);
      }
    }

    loadUsers();
  }, []);

  return (
    <AppShell
      active="admin-users"
      eyebrow="Admin Access"
      title="All users"
      description="View registered users, their recent ATS activity, and the resumes they have analyzed."
    >
      {loading ? <div className="py-20 text-center text-[#94A3B8]">Loading users...</div> : null}
      {error && !loading ? <Card className="p-4 text-sm text-white">{error}</Card> : null}
      {!loading && !error ? (
        <div className="space-y-4">
          <SectionHeader eyebrow="Admin Directory" title="User details and resume activity" description="A compact admin list with user identity, ATS signals, and recent resume analysis snapshots." />
          {users.map((user) => (
            <Card key={user._id || user.email} className="p-4">
              <Grid className="grid-cols-1 lg:grid-cols-[1fr_220px_1.2fr]">
                <div>
                  <p className="text-lg font-semibold text-white">{user.name || "No name"}</p>
                  <p className="mt-1 text-sm text-[#94A3B8]">{user.email}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-[#94A3B8]">{user.role}</span>
                    <span className="rounded-full border border-[#22D3EE]/20 bg-[#0e1826] px-3 py-1 text-xs text-[#67e8f9]">{user.totalAnalyses} scans</span>
                  </div>
                </div>
                <div className="rounded-[24px] border border-white/10 bg-[#0f172a]/35 p-4">
                  <p className="text-xs uppercase tracking-[0.34em] text-[#94A3B8]">Latest ATS</p>
                  <p className="mt-2 text-3xl font-semibold text-white">{user.latestScore ?? "--"}</p>
                  <p className="mt-4 text-xs uppercase tracking-[0.34em] text-[#94A3B8]">Latest scan</p>
                  <p className="mt-2 text-sm text-[#cbd5e1]">{user.latestAnalysisDate ? formatDate(user.latestAnalysisDate) : "No scans yet"}</p>
                </div>
                <div className="rounded-[24px] border border-white/10 bg-[#0f172a]/35 p-4">
                  <p className="text-xs uppercase tracking-[0.34em] text-[#94A3B8]">Recent resumes</p>
                  <div className="mt-3 space-y-3">
                    {(user.recentResumes || []).length ? (
                      user.recentResumes.map((resume) => (
                        <div key={resume._id} className="rounded-2xl border border-white/10 bg-[#101828] px-4 py-3">
                          <div className="flex items-center justify-between gap-3">
                            <p className="text-sm font-medium text-white">{resume.fileName}</p>
                            <span className="text-sm text-[#67e8f9]">{resume.overallScore}/100</span>
                          </div>
                          <p className="mt-2 text-xs uppercase tracking-[0.26em] text-[#94A3B8]">{resume.role}</p>
                          <p className="mt-2 text-sm text-[#cbd5e1]">
                            {resume.smartWarnings?.length || 0} warnings, {resume.missingSkillsCount || 0} missing skills
                          </p>
                        </div>
                      ))
                    ) : (
                      <div className="rounded-2xl border border-white/10 bg-[#101828] px-4 py-3 text-sm text-[#94A3B8]">No resume activity yet.</div>
                    )}
                  </div>
                </div>
              </Grid>
            </Card>
          ))}
        </div>
      ) : null}
    </AppShell>
  );
}
