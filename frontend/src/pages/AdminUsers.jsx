import { useEffect, useState } from "react";

import api from "../api/axios";
import AppShell from "../components/AppShell";
import Card from "../components/Card";
import { Grid, Section } from "../components/Layout";
import SectionHeader from "../components/SectionHeader";
import { formatDate, shorten } from "../utils/report";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [selectedUserId, setSelectedUserId] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [detailLoading, setDetailLoading] = useState(false);
  const [error, setError] = useState("");
  const [detailError, setDetailError] = useState("");

  useEffect(() => {
    async function loadUsers() {
      try {
        const response = await api.get("/auth/admin/users");
        const nextUsers = response.data.users || [];
        setUsers(nextUsers);

        if (nextUsers[0]?._id) {
          setSelectedUserId(nextUsers[0]._id);
        }
      } catch (requestError) {
        setError(requestError.response?.data?.message || "Unable to load users.");
      } finally {
        setLoading(false);
      }
    }

    loadUsers();
  }, []);

  useEffect(() => {
    async function loadUserDetails() {
      if (!selectedUserId) return;

      setDetailLoading(true);
      setDetailError("");

      try {
        const response = await api.get(`/auth/admin/users/${selectedUserId}`);
        setSelectedUser(response.data.user || null);
      } catch (requestError) {
        setSelectedUser(null);
        setDetailError(requestError.response?.data?.message || "Unable to load user details.");
      } finally {
        setDetailLoading(false);
      }
    }

    loadUserDetails();
  }, [selectedUserId]);

  async function handleViewResume(resumeId, fileName) {
    try {
      const response = await api.get(`/auth/admin/resumes/${resumeId}/file`, {
        responseType: "blob",
      });

      const blobUrl = window.URL.createObjectURL(new Blob([response.data], { type: response.headers["content-type"] }));
      const viewer = window.open(blobUrl, "_blank", "noopener,noreferrer");

      if (!viewer) {
        const anchor = document.createElement("a");
        anchor.href = blobUrl;
        anchor.target = "_blank";
        anchor.rel = "noopener noreferrer";
        anchor.download = fileName || "resume";
        anchor.click();
      }

      window.setTimeout(() => window.URL.revokeObjectURL(blobUrl), 60000);
    } catch (requestError) {
      setDetailError(requestError.response?.data?.message || "Unable to open the original resume file.");
    }
  }

  return (
    <AppShell
      active="admin-users"
      eyebrow="Admin Access"
      title="All users"
      description="Browse users in a compact admin directory, then open a focused scan history view for each account."
    >
      {loading ? <div className="py-20 text-center text-[#94A3B8]">Loading users...</div> : null}
      {error && !loading ? <Card className="p-4 text-sm text-white">{error}</Card> : null}

      {!loading && !error ? (
        <div className="space-y-4">
          <Section>
            <SectionHeader
              eyebrow="User Directory"
              title="Select a user"
              description="Small cards keep the directory fast to scan. Click any user to open their complete scan history."
            />
            <Grid className="grid-cols-1 md:grid-cols-2 xl:grid-cols-4">
              {users.map((user) => {
                const isActive = user._id === selectedUserId;

                return (
                  <button
                    key={user._id || user.email}
                    type="button"
                    onClick={() => setSelectedUserId(user._id)}
                    className={`text-left transition ${
                      isActive ? "scale-[1.01]" : "hover:scale-[1.01]"
                    }`}
                  >
                    <Card
                      className={`p-4 ${isActive ? "border-[#22D3EE]/30 bg-[#0e1826]/80 shadow-[0_0_40px_rgba(34,211,238,0.14)]" : ""}`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="truncate text-base font-semibold text-white">{user.name || "No name"}</p>
                          <p className="mt-1 truncate text-sm text-[#94A3B8]">{user.email}</p>
                        </div>
                        <span className="rounded-full border border-[#22D3EE]/20 bg-[#0e1826] px-3 py-1 text-xs text-[#67e8f9]">
                          {user.totalAnalyses}
                        </span>
                      </div>
                      <div className="mt-4 flex items-center justify-between text-sm">
                        <span className="text-[#94A3B8]">Latest ATS</span>
                        <span className="font-medium text-white">{user.latestScore ?? "--"}</span>
                      </div>
                    </Card>
                  </button>
                );
              })}
            </Grid>
          </Section>

          <Section>
            <SectionHeader
              eyebrow="Selected User"
              title={selectedUser ? `${selectedUser.name || "User"} scan history` : "User details"}
              description="Every scan is listed below with score, date, role, warnings, and a resume file action where available."
            />

            {detailLoading ? <Card className="p-8 text-sm text-[#94A3B8]">Loading user details...</Card> : null}
            {detailError && !detailLoading ? <Card className="p-4 text-sm text-white">{detailError}</Card> : null}

            {selectedUser && !detailLoading ? (
              <div className="space-y-4">
                <Grid className="grid-cols-1 md:grid-cols-3">
                  <Card className="p-4">
                    <p className="text-xs uppercase tracking-[0.32em] text-[#94A3B8]">Identity</p>
                    <p className="mt-3 text-lg font-semibold text-white">{selectedUser.name || "No name"}</p>
                    <p className="mt-1 text-sm text-[#94A3B8]">{selectedUser.email}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-[#94A3B8]">{selectedUser.role}</span>
                      <span className="rounded-full border border-[#22D3EE]/20 bg-[#0e1826] px-3 py-1 text-xs text-[#67e8f9]">{selectedUser.totalAnalyses} scans</span>
                    </div>
                  </Card>

                  <Card className="p-4">
                    <p className="text-xs uppercase tracking-[0.32em] text-[#94A3B8]">Latest ATS</p>
                    <p className="mt-3 text-3xl font-semibold text-white">{selectedUser.latestScore ?? "--"}</p>
                    <p className="mt-4 text-xs uppercase tracking-[0.32em] text-[#94A3B8]">Latest activity</p>
                    <p className="mt-2 text-sm text-[#cbd5e1]">{selectedUser.latestAnalysisDate ? formatDate(selectedUser.latestAnalysisDate) : "No scans yet"}</p>
                  </Card>

                  <Card className="p-4">
                    <p className="text-xs uppercase tracking-[0.32em] text-[#94A3B8]">Resume access</p>
                    <p className="mt-3 text-sm leading-7 text-[#94A3B8]">
                      Uploaded PDF, DOCX, and TXT files can be opened directly from each scan row when the original file is available.
                    </p>
                  </Card>
                </Grid>

                <Card className="p-4">
                  <div className="space-y-3">
                    {(selectedUser.scans || []).length ? (
                      selectedUser.scans.map((scan) => (
                        <div
                          key={scan._id}
                          className="grid gap-3 rounded-[22px] border border-white/10 bg-white/[0.03] px-4 py-4 xl:grid-cols-[100px_1.1fr_180px_170px]"
                        >
                          <div className="flex items-center">
                            <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#22D3EE]/20 bg-[#0e1826] text-base font-semibold text-white">
                              {scan.overallScore ?? "--"}
                            </div>
                          </div>

                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-white">{shorten(scan.fileName, 64)}</p>
                            <p className="mt-1 text-xs uppercase tracking-[0.24em] text-[#94A3B8]">{scan.role || "General"}</p>
                            <p className="mt-2 text-sm text-[#cbd5e1]">
                              {scan.smartWarnings?.length || 0} warnings, {scan.missingSkillsCount || 0} missing skills
                            </p>
                          </div>

                          <div className="text-sm">
                            <p className="text-[#94A3B8]">Scan date</p>
                            <p className="mt-2 text-white">{formatDate(scan.createdAt)}</p>
                          </div>

                          <div className="flex items-center xl:justify-end">
                            <button
                              type="button"
                              disabled={!scan.canViewResume}
                              onClick={() => handleViewResume(scan.resumeId, scan.fileName)}
                              className="rounded-[18px] border border-[#22D3EE]/25 bg-[#0e1826] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#142239] disabled:cursor-not-allowed disabled:border-white/10 disabled:bg-transparent disabled:text-[#64748B]"
                            >
                              {scan.canViewResume ? "View Resume" : "File Unavailable"}
                            </button>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="rounded-[22px] border border-white/10 bg-white/[0.03] px-4 py-4 text-sm text-[#94A3B8]">
                        This user has not analyzed any resumes yet.
                      </div>
                    )}
                  </div>
                </Card>
              </div>
            ) : null}
          </Section>
        </div>
      ) : null}
    </AppShell>
  );
}
