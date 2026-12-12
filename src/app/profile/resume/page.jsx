"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import AuthGuard from "@/components/AuthGuard";
import { Button } from "@/components/ui/Button";
import {
  compileLatex as compileLatexApi,
  uploadResume as uploadResumeApi,
  getResumeSource as getResumeSourceApi,
} from "@/lib/services/profileApi";
import { agentResultsApi } from "@/lib/services/agentResultsApi";

const DEFAULT_TEMPLATE = `\\documentclass[11pt]{article}
\\usepackage[margin=1in]{geometry}
\\usepackage[hidelinks]{hyperref}
\\usepackage{lmodern}
\\begin{document}
\\begin{center}
  {\\LARGE Your Name}\\\\
  \\vspace{2pt}
  \\href{mailto:your@email.com}{your@email.com} \\textbar{}
  +1~234~567~8901 \\textbar{}
  LinkedIn: \\url{https://linkedin.com/in/your} \\textbar{}
  GitHub: \\url{https://github.com/your}
\\end{center}

\\section*{Summary}
Brief summary about your skills and experience.

\\section*{Experience}
\\textbf{Company}, Role \\hfill 2023--Present\\\\
\\begin{itemize}
  \\item Key achievement one
  \\item Key achievement two
\\end{itemize}

\\section*{Education}
University Name, Degree, Year

\\section*{Skills}
Language1, Language2, Tool1, Tool2

\\end{document}`;

export default function ResumeEditorPage() {
  const [template, setTemplate] = useState("template1.tex");
  const [latex, setLatex] = useState("");
  const [pdfUrl, setPdfUrl] = useState("");
  const [isCompiling, setIsCompiling] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [livePreview, setLivePreview] = useState(false);
  const [resumeAnalysis, setResumeAnalysis] = useState(null);
  const [analysisLoading, setAnalysisLoading] = useState(false);
  const { data: session } = useSession();
  const editorTextAreaRef = useRef(null);
  const debounceRef = useRef(null);
  const lastBlobUrlRef = useRef("");

  const loadUserLatex = async () => {
    try {
      const res = await getResumeSourceApi();
      const data = res?.data;
      if (!data) throw new Error("no data");
      if (typeof data === "string") {
        try {
          const j = JSON.parse(data);
          if (j?.latex && typeof j.latex === "string" && j.latex.trim())
            return j.latex;
        } catch {
          if (data.trim()) return data;
        }
      }
      if (
        typeof data === "object" &&
        data?.latex &&
        typeof data.latex === "string"
      )
        return data.latex;
    } catch {}
    try {
      const saved =
        typeof window !== "undefined"
          ? localStorage.getItem("resumeEditor.latex")
          : null;
      if (saved && saved.trim()) return saved;
    } catch {}
    return null;
  };

  const compileToBlob = async () => {
    try {
      if (typeof compileLatexApi === "function") {
        const res = await compileLatexApi(buildLatexForCompile(latex));
        console.log("compileLatexApi response:", res);
        if (res?.data) return res.data;
      }
    } catch (_) {}
  };

  const buildLatexForCompile = (src) => {
    const hasDoc =
      /\\documentclass/.test(src) || /\\begin\{document\}/.test(src);
    if (hasDoc) return src;
    return `\\documentclass[11pt]{article}
\\usepackage[margin=1in]{geometry}
\\usepackage[hidelinks]{hyperref}
\\usepackage{lmodern}
\\begin{document}
${src}
\\end{document}`;
  };

  useEffect(() => {
    const init = async () => {
      // Prefer user's stored LaTeX
      const userLatex = await loadUserLatex();
      if (userLatex) {
        setLatex(userLatex);
        return;
      }
      try {
        const res = await fetch(`/${template}`);
        const txt = res.ok ? await res.text() : DEFAULT_TEMPLATE;
        setLatex(txt);
      } catch {
        setLatex(DEFAULT_TEMPLATE);
      }
    };
    init();
    return () => {
      if (lastBlobUrlRef.current) URL.revokeObjectURL(lastBlobUrlRef.current);
    };
  }, [template]);

  useEffect(() => {
    const loadResumeAnalysis = async () => {
      console.log("[Resume Page] Loading resume analysis from agents...");
      setAnalysisLoading(true);
      try {
        const token = session?.user?.token || localStorage.getItem("accessToken");
        const result = await agentResultsApi.getResumeAnalysis(token);
        console.log("[Resume Page] Resume Analysis Result:", result);
        setResumeAnalysis(result.resumeAnalysis);
      } catch (error) {
        console.error("[Resume Page] Failed to load resume analysis:", error);
      } finally {
        setAnalysisLoading(false);
      }
    };
    loadResumeAnalysis();
  }, [session]);

  const scheduleCompile = () => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => compileLatex(), 600);
  };

  useEffect(() => {
    if (livePreview) scheduleCompile();
    try {
      if (latex) localStorage.setItem("resumeEditor.latex", latex);
    } catch {}
  }, [latex, livePreview]);

  const compileLatex = async () => {
    try {
      setIsCompiling(true);
      const blob = await compileToBlob();
      if (lastBlobUrlRef.current) URL.revokeObjectURL(lastBlobUrlRef.current);
      const url = URL.createObjectURL(blob);
      lastBlobUrlRef.current = url;
      setPdfUrl(url);
    } catch (err) {
      alert(err?.message || "Compile failed");
    } finally {
      setIsCompiling(false);
    }
  };

  const downloadPdf = async () => {
    try {
      const blob = await compileToBlob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "resume.pdf";
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      alert(err?.message || "Compile failed");
    }
  };

  const uploadCompiledPdf = async () => {
    try {
      setIsUploading(true);
      const blob = await compileToBlob();
      const file = new File([blob], "resume.pdf", { type: "application/pdf" });
      const formData = new FormData();
      formData.append("resume", file);
      formData.append("latex", latex);
      await uploadResumeApi(formData);
      window.location.href = "/profile";
    } catch (err) {
      alert(err?.message || "Upload failed. Please check your token or file.");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <AuthGuard>
      <div className="workspace-page">
        <div className="workspace-container">
          <header className="workspace-heading flex flex-wrap items-center justify-between gap-3">
            <h1 className="page-title">Résumé editor</h1>
            <Link href="/profile" className="app-text-button">&larr; Back to Profile</Link>
          </header>
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <select
              aria-label="Résumé template"
              value={template}
              onChange={(e) => setTemplate(e.target.value)}
              className="app-field px-3 py-2 text-sm"
            >
              <option value="template1.tex">Classic Resume</option>
              <option value="template2.tex">Modern Resume</option>
            </select>
            <Button
              onClick={compileLatex}
              disabled={isCompiling}
            >
              {isCompiling ? "Compiling..." : "Compile PDF"}
            </Button>
            <Button
              variant="outlined"
              onClick={downloadPdf}
            >
              Download PDF
            </Button>
            <Button
              variant="outlined"
              onClick={uploadCompiledPdf}
              disabled={isUploading || isCompiling}
            >
              {isUploading ? "Uploading..." : "Upload Compiled PDF"}
            </Button>
            <label className="flex min-h-10 items-center gap-2 text-sm sm:ml-auto">
              <input
                type="checkbox"
                checked={livePreview}
                onChange={(e) => setLivePreview(e.target.checked)}
              />
              Live preview
            </label>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="flex h-[75vh] min-w-0 flex-col overflow-hidden rounded-2xl border border-grey-200 bg-white">
              <div className="border-b border-grey-200 bg-grey-50 px-4 py-3 text-sm font-medium text-grey-700">
                LaTeX Editor
              </div>
              <div className="flex-1 min-h-0 overflow-hidden">
                <textarea
                  aria-label="LaTeX source"
                  ref={editorTextAreaRef}
                  value={latex}
                  onChange={(e) => setLatex(e.target.value)}
                  className="h-full w-full p-4 font-mono text-sm outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-600"
                />
              </div>
            </div>
            <div className="flex h-[75vh] min-w-0 flex-col overflow-hidden rounded-2xl border border-grey-200 bg-white">
              <div className="border-b border-grey-200 bg-grey-50 px-4 py-3 text-sm font-medium text-grey-700">
                PDF Preview
              </div>
              {pdfUrl ? (
                <iframe
                  title="PDF Preview"
                  src={pdfUrl}
                  className="flex-1 w-full"
                />
              ) : (
                <div className="flex-1 w-full flex items-center justify-center text-gray-400 text-sm">
                  Compile to preview
                </div>
              )}
            </div>
          </div>

          {resumeAnalysis && (
            <div className="mt-6 bg-white border rounded p-6">
              <h3 className="text-lg font-semibold mb-4">ATS Analysis</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-blue-600 mb-2">
                    {resumeAnalysis.atsScore || 0}/100
                  </div>
                  <div className="text-sm text-gray-600">ATS Compatibility</div>
                  <div className="text-xs text-gray-500 mt-1">
                    Generated{" "}
                    {new Date(resumeAnalysis.generatedAt).toLocaleDateString()}
                  </div>
                </div>
                <div className="md:col-span-2">
                  <h4 className="font-medium mb-3">Top Improvements</h4>
                  <div className="space-y-2">
                    {resumeAnalysis.recommendations
                      ?.slice(0, 5)
                      .map((rec, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-2 text-sm"
                        >
                          <span className="text-blue-600 font-bold">
                            {idx + 1}.
                          </span>
                          <span className="text-gray-700">
                            {typeof rec === "string"
                              ? rec
                              : rec.text ||
                                rec.recommendation ||
                                "Improve resume content"}
                          </span>
                        </div>
                      ))}
                    {(!resumeAnalysis.recommendations ||
                      resumeAnalysis.recommendations.length === 0) && (
                      <div className="text-sm text-gray-500">
                        No specific recommendations available. Keep refining
                        your resume!
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {analysisLoading && (
            <div className="mt-6 bg-white border rounded p-6 text-center text-gray-500">
              Loading resume analysis...
            </div>
          )}
        </div>
      </div>
    </AuthGuard>
  );
}
