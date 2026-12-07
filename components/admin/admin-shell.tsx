"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { AdminContext, type ToastTone } from "@/components/admin/context";
import { BrandMark } from "@/components/site/logo";
import { ArrowUpRight, Info, Reset } from "@/components/ui/icons";
import {
  ADMIN_PANELS,
  type AdminArticle,
  type AdminPanelId,
  type AdminReview,
  type AdminStore,
} from "@/components/admin/types";
import type { Vehicle } from "@/lib/content/types";
import {
  cloneStore,
  clearStore,
  downloadFile,
  loadStore,
  saveStore,
  STORAGE_KEY,
  validateBundle,
} from "@/components/admin/store";
import { Button, Dialog, InlineNotice } from "@/components/admin/ui";
import { OverviewPanel } from "@/components/admin/panels/overview";
import { ArticlesPanel } from "@/components/admin/panels/articles";
import { ReviewsPanel } from "@/components/admin/panels/reviews";
import { VehiclesPanel } from "@/components/admin/panels/vehicles";
import { HomepagePanel } from "@/components/admin/panels/homepage";
import { CategoriesPanel } from "@/components/admin/panels/categories";
import { PartnerPanel } from "@/components/admin/panels/partner";
import { ReferencePanel } from "@/components/admin/panels/reference";
import { SeoPanel } from "@/components/admin/panels/seo";

type ToastState = { message: string; tone: ToastTone; key: number } | null;

type PendingImport = {
  store: AdminStore;
  filename: string;
  confirmed: boolean;
};

export function AdminShell({ seedStore }: { seedStore: AdminStore }) {
  const [store, setStore] = useState<AdminStore>(seedStore);
  const [tab, setTabState] = useState<AdminPanelId>("overview");
  const [hydrated, setHydrated] = useState(false);
  const [savedAt, setSavedAt] = useState<Date | null>(null);
  const [storageError, setStorageError] = useState<string | null>(null);
  const [loadNotice, setLoadNotice] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastState>(null);
  const [focusedArticleId, setFocusedArticleId] = useState<string | null>(null);

  const [importDialogOpen, setImportDialogOpen] = useState(false);
  const [pendingImport, setPendingImport] = useState<PendingImport | null>(null);
  const [importErrors, setImportErrors] = useState<string[]>([]);
  const [importFilename, setImportFilename] = useState("");
  const [resetOpen, setResetOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const toastTimer = useRef<number | null>(null);

  /* Load the local working copy after hydration. */
  useEffect(() => {
    const loaded = loadStore(seedStore);
    setStore(loaded.store);
    setHydrated(true);
    if (loaded.error) {
      setStorageError(loaded.error);
      setLoadNotice(loaded.error);
    }
  }, [seedStore]);

  /* Autosave the working copy to this browser. */
  useEffect(() => {
    if (!hydrated) return;
    const timer = window.setTimeout(() => {
      const result = saveStore(store);
      if (result.ok) {
        setSavedAt(new Date());
        setStorageError((current) =>
          current && current.includes("Could not save") ? null : current,
        );
      } else if (result.error) {
        setStorageError(result.error);
      }
    }, 450);
    return () => window.clearTimeout(timer);
  }, [store, hydrated]);

  useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    };
  }, []);

  const notify = useCallback((message: string, tone: ToastTone = "success") => {
    setToast({ message, tone, key: Date.now() });
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 4800);
  }, []);

  const setTab = useCallback((next: AdminPanelId) => {
    setTabState(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const updateArticle = useCallback(
    (article: AdminArticle) => {
      setStore((previous) => ({
        ...previous,
        articles: previous.articles.map((item) =>
          item.id === article.id
            ? { ...article, adminUpdatedAt: new Date().toISOString() }
            : item,
        ),
      }));
    },
    [setStore],
  );

  const addArticle = useCallback(
    (article: AdminArticle) => {
      setStore((previous) => ({
        ...previous,
        articles: [{ ...article, adminUpdatedAt: new Date().toISOString() }, ...previous.articles],
      }));
    },
    [setStore],
  );

  const removeArticle = useCallback(
    (id: string) => {
      setStore((previous) => ({
        ...previous,
        articles: previous.articles.filter((item) => item.id !== id),
      }));
    },
    [setStore],
  );

  const updateReview = useCallback(
    (review: AdminReview) => {
      setStore((previous) => ({
        ...previous,
        reviews: previous.reviews.map((item) =>
          item.id === review.id
            ? { ...review, adminUpdatedAt: new Date().toISOString() }
            : item,
        ),
      }));
    },
    [setStore],
  );

  const addReview = useCallback(
    (review: AdminReview) => {
      setStore((previous) => ({
        ...previous,
        reviews: [{ ...review, adminUpdatedAt: new Date().toISOString() }, ...previous.reviews],
      }));
    },
    [setStore],
  );

  const removeReview = useCallback(
    (id: string) => {
      setStore((previous) => ({
        ...previous,
        reviews: previous.reviews.filter((item) => item.id !== id),
      }));
    },
    [setStore],
  );

  const updateVehicle = useCallback(
    (vehicle: Vehicle) => {
      setStore((previous) => ({
        ...previous,
        vehicles: previous.vehicles.map((item) => (item.id === vehicle.id ? vehicle : item)),
      }));
    },
    [setStore],
  );

  const resetVehicle = useCallback(
    (id: string) => {
      const original = seedStore.vehicles.find((vehicle) => vehicle.id === id);
      if (!original) return;
      setStore((previous) => ({
        ...previous,
        vehicles: previous.vehicles.map((item) =>
          item.id === id ? { ...original } : item,
        ),
      }));
    },
    [seedStore, setStore],
  );

  const updateSettings = useCallback(
    <K extends keyof AdminStore["settings"]>(
      key: K,
      value: AdminStore["settings"][K],
    ) => {
      setStore((previous) => ({
        ...previous,
        settings: { ...previous.settings, [key]: value },
      }));
    },
    [setStore],
  );

  const openArticle = useCallback(
    (id: string) => {
      setFocusedArticleId(id);
      setTab("articles");
    },
    [setTab],
  );

  const clearFocusedArticle = useCallback(() => setFocusedArticleId(null), []);

  const exportStore = useCallback(() => {
    const date = new Date().toISOString().slice(0, 10);
    downloadFile(
      `tmi-content-desk-${date}.json`,
      JSON.stringify({ ...store, updatedAt: new Date().toISOString() }, null, 2),
      "application/json",
    );
    notify("Working copy exported as JSON.");
  }, [store, notify]);

  const requestImport = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const handleFile = useCallback(
    async (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      event.target.value = "";
      if (!file) return;
      setImportFilename(file.name);
      setPendingImport(null);
      setImportErrors([]);
      try {
        const text = await file.text();
        const parsed: unknown = JSON.parse(text);
        const result = validateBundle(parsed);
        if (!result.ok) {
          setImportErrors(result.errors.slice(0, 12));
          setImportDialogOpen(true);
          return;
        }
        setPendingImport({ store: result.store, filename: file.name, confirmed: false });
        setImportDialogOpen(true);
      } catch {
        setImportErrors([
          "That file is not valid JSON. Export a bundle from this desk and try again.",
        ]);
        setImportDialogOpen(true);
      }
    },
    [],
  );

  const confirmImport = useCallback(() => {
    if (!pendingImport?.confirmed) return;
    setStore(pendingImport.store);
    setImportDialogOpen(false);
    setPendingImport(null);
    notify(`Imported working copy from ${pendingImport.filename}.`);
  }, [pendingImport, notify]);

  const copyText = useCallback(
    async (text: string, label = "Copied to clipboard.") => {
      try {
        await navigator.clipboard.writeText(text);
        notify(label);
        return true;
      } catch {
        try {
          const area = document.createElement("textarea");
          area.value = text;
          area.setAttribute("readonly", "");
          area.style.position = "fixed";
          area.style.opacity = "0";
          document.body.appendChild(area);
          area.select();
          document.execCommand("copy");
          area.remove();
          notify(label);
          return true;
        } catch {
          notify("Copy failed. Use the download option instead.", "error");
          return false;
        }
      }
    },
    [notify],
  );

  const counts = {
    articles: store.articles.length,
    drafts: store.articles.filter((article) => article.status === "Draft").length,
    scheduled: store.articles.filter((article) => article.status === "Scheduled").length,
    reviews: store.reviews.length,
    vehicles: store.vehicles.length,
  };

  const panelCounts: Partial<Record<AdminPanelId, number>> = {
    articles: counts.articles,
    reviews: counts.reviews,
    vehicles: counts.vehicles,
  };

  const activePanel = ADMIN_PANELS.find((panel) => panel.id === tab);

  const contextValue = {
    store,
    seed: seedStore,
    setStore,
    tab,
    setTab,
    updateArticle,
    addArticle,
    removeArticle,
    updateReview,
    addReview,
    removeReview,
    updateVehicle,
    resetVehicle,
    updateSettings,
    notify,
    savedAt,
    storageError,
    focusedArticleId,
    openArticle,
    clearFocusedArticle,
    exportStore,
    requestImport,
    copyText,
  };

  return (
    <AdminContext.Provider value={contextValue}>
      <div className="min-h-screen bg-[#F0EDE6] text-ink">
        <input
          ref={fileInputRef}
          type="file"
          accept="application/json,.json"
          onChange={handleFile}
          className="sr-only"
          aria-label="Import a content desk working copy"
        />

        <header className="sticky top-0 z-[60] border-b border-white/10 bg-ink text-paper">
          <div className="mx-auto flex max-w-[1600px] flex-wrap items-center gap-x-4 gap-y-2 px-4 py-2.5 sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-2.5">
              <BrandMark inverted className="h-8 w-8 shrink-0" />
              <div className="min-w-0 leading-none">
                <p className="font-mono text-[0.4375rem] uppercase tracking-[0.3em] text-paper/45">
                  The Motoring Index
                </p>
                <p className="mt-1 text-[0.8125rem] font-semibold uppercase tracking-[0.08em] text-paper">
                  Content desk
                </p>
              </div>
              <span className="ml-1 hidden items-center gap-1.5 border border-accent-light/30 bg-accent/15 px-2 py-1 font-mono text-[0.5rem] uppercase tracking-[0.12em] text-accent-light sm:inline-flex">
                <span className="h-1 w-1 rounded-full bg-accent-light" aria-hidden />
                Local draft
              </span>
            </div>

            <div className="ml-auto flex items-center gap-2">
              <p className="mr-1 hidden font-mono text-[0.5rem] uppercase tracking-[0.1em] text-paper/40 md:block">
                {savedAt
                  ? `Saved ${savedAt.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}`
                  : "Not saved yet"}
              </p>
              <button
                type="button"
                onClick={exportStore}
                className="border border-paper/25 px-2.5 py-1.5 text-[0.6875rem] font-medium text-paper transition-colors hover:bg-paper hover:text-ink"
              >
                Export
              </button>
              <button
                type="button"
                onClick={requestImport}
                className="border border-paper/25 px-2.5 py-1.5 text-[0.6875rem] font-medium text-paper transition-colors hover:bg-paper hover:text-ink"
              >
                Import
              </button>
              <Link
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 border border-transparent px-1.5 py-1.5 text-[0.6875rem] text-paper/70 transition-colors hover:text-paper"
              >
                View site <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </header>

        <div className="mx-auto flex max-w-[1600px]">
          <aside className="sticky top-[49px] hidden h-[calc(100vh-49px)] w-[232px] shrink-0 flex-col border-r border-line bg-paper lg:flex">
            <div className="px-3 py-4">
              <p className="mb-2 px-2 font-mono text-[0.5rem] uppercase tracking-[0.2em] text-graphite/70">
                Workspace
              </p>
              <nav aria-label="Content desk sections">
                <ul className="space-y-0.5">
                  {ADMIN_PANELS.map((panel) => {
                    const active = panel.id === tab;
                    const count = panelCounts[panel.id];
                    return (
                      <li key={panel.id}>
                        <button
                          type="button"
                          onClick={() => setTab(panel.id)}
                          aria-current={active ? "page" : undefined}
                          className={`group flex w-full items-center justify-between gap-2 border-l-2 px-2.5 py-2 text-left text-[0.8125rem] transition-colors ${
                            active
                              ? "border-accent bg-paper-deep/70 font-semibold text-ink"
                              : "border-transparent text-graphite hover:bg-paper-deep/40 hover:text-ink"
                          }`}
                        >
                          <span className="truncate">{panel.label}</span>
                          {typeof count === "number" ? (
                            <span
                              className={`shrink-0 font-mono text-[0.5625rem] tabular-nums ${
                                active ? "text-accent-deep" : "text-graphite/60"
                              }`}
                            >
                              {count}
                            </span>
                          ) : null}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </div>

            <div className="mt-auto border-t border-line p-3">
              <div className="border border-line bg-paper-deep/40 p-3">
                <p className="font-mono text-[0.5rem] uppercase tracking-[0.14em] text-graphite">
                  Working copy
                </p>
                <p className="mt-1.5 text-[0.6875rem] leading-relaxed text-graphite">
                  Stored in this browser only. Nothing is sent to a server.
                </p>
                <div className="mt-2.5 flex items-center gap-1.5 font-mono text-[0.5625rem] uppercase tracking-[0.06em] text-graphite">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      storageError ? "bg-accent" : "bg-[#1F4D3A]"
                    }`}
                    aria-hidden
                  />
                  {storageError ? "Storage issue" : "Saving locally"}
                </div>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  <Button size="sm" variant="secondary" onClick={() => setResetOpen(true)}>
                    <Reset className="h-3 w-3" /> Reset
                  </Button>
                  <Button size="sm" variant="ghost" onClick={() => setTab("overview")}>
                    Export guide
                  </Button>
                </div>
                <p className="mt-2 break-words font-mono text-[0.5rem] leading-relaxed text-graphite/50">
                  {STORAGE_KEY}
                </p>
              </div>
              <p className="mt-3 px-1 text-[0.625rem] leading-relaxed text-graphite/70">
                Draft workspace — not connected to the live site.
              </p>
            </div>
          </aside>

          <div className="min-w-0 flex-1">
            <div className="border-b border-line bg-paper lg:hidden">
              <nav
                aria-label="Content desk sections"
                className="no-scrollbar flex gap-1 overflow-x-auto px-3 py-2"
              >
                {ADMIN_PANELS.map((panel) => {
                  const active = panel.id === tab;
                  return (
                    <button
                      key={panel.id}
                      type="button"
                      onClick={() => setTab(panel.id)}
                      aria-current={active ? "page" : undefined}
                      className={`shrink-0 border px-2.5 py-1.5 text-[0.6875rem] font-medium transition-colors ${
                        active
                          ? "border-ink bg-ink text-paper"
                          : "border-ink/15 text-graphite"
                      }`}
                    >
                      {panel.label}
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="mx-auto max-w-[1280px] px-4 py-5 sm:px-6 lg:px-8 lg:py-7">
              <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-graphite">
                    Content desk
                  </p>
                  <h1 className="mt-1 text-[1.65rem] font-semibold leading-tight tracking-[-0.025em] sm:text-[1.9rem]">
                    {activePanel?.label}
                  </h1>
                  <p className="mt-0.5 text-xs text-graphite">{activePanel?.hint}</p>
                </div>
                <p className="font-mono text-[0.5625rem] uppercase tracking-[0.08em] text-graphite/70">
                  Working copy · {counts.articles} articles · {counts.reviews} reviews ·{" "}
                  {counts.vehicles} vehicles
                </p>
              </div>

              <InlineNotice
                tone="warning"
                title="Draft workspace — not connected to the live site."
              >
                Everything here is stored in this browser. Do not enter personal or confidential
                data. To publish, export the article as TypeScript and commit it through the
                content pipeline.{" "}
                <button
                  type="button"
                  onClick={() => setTab("overview")}
                  className="font-medium underline underline-offset-2 hover:text-accent"
                >
                  How publishing works
                </button>
              </InlineNotice>

              {loadNotice ? (
                <div className="mt-4">
                  <InlineNotice tone="warning" title="Local storage notice">
                    {loadNotice}{" "}
                    <button
                      type="button"
                      onClick={() => setLoadNotice(null)}
                      className="font-medium underline underline-offset-2"
                    >
                      Dismiss
                    </button>
                  </InlineNotice>
                </div>
              ) : null}
              {storageError && storageError !== loadNotice ? (
                <div className="mt-4">
                  <InlineNotice tone="error" title="Storage problem">
                    {storageError}
                  </InlineNotice>
                </div>
              ) : null}

              <div className="mt-5">
                {ADMIN_PANELS.map((panel) => (
                  <div key={panel.id} hidden={panel.id !== tab}>
                    {panel.id === "overview" ? <OverviewPanel /> : null}
                    {panel.id === "articles" ? <ArticlesPanel /> : null}
                    {panel.id === "reviews" ? <ReviewsPanel /> : null}
                    {panel.id === "vehicles" ? <VehiclesPanel /> : null}
                    {panel.id === "homepage" ? <HomepagePanel /> : null}
                    {panel.id === "categories" ? <CategoriesPanel /> : null}
                    {panel.id === "partner" ? <PartnerPanel /> : null}
                    {panel.id === "reference" ? <ReferencePanel /> : null}
                    {panel.id === "seo" ? <SeoPanel /> : null}
                  </div>
                ))}
              </div>

              <footer className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4 text-[0.625rem] text-graphite">
                <p>
                  The Motoring Index content desk · working copy v1 ·{" "}
                  <Link href="/about/editorial-standards" className="underline underline-offset-2">
                    editorial standards
                  </Link>
                </p>
                <p className="inline-flex items-center gap-1.5">
                  <Info className="h-3 w-3" /> No authentication in this build. Do not deploy the
                  desk publicly in this state.
                </p>
              </footer>
            </div>
          </div>
        </div>

        {toast ? (
          <div
            role="status"
            aria-live="polite"
            className={`fixed bottom-4 right-4 z-[100] max-w-sm border px-4 py-3 text-sm shadow-xl ${
              toast.tone === "error"
                ? "border-accent/40 bg-accent text-white"
                : toast.tone === "info"
                  ? "border-ink/20 bg-paper text-ink"
                  : "border-[#1F4D3A]/30 bg-[#1F4D3A] text-paper"
            }`}
            key={toast.key}
          >
            {toast.message}
          </div>
        ) : null}

        <Dialog
          open={importDialogOpen}
          onClose={() => {
            setImportDialogOpen(false);
            setPendingImport(null);
            setImportErrors([]);
          }}
          title={pendingImport ? "Import working copy?" : "Import could not be completed"}
          description={
            pendingImport
              ? `This will replace the working copy in this browser with the contents of ${importFilename}. Export your current copy first if you might need it.`
              : importFilename
                ? `The file ${importFilename} did not pass validation.`
                : undefined
          }
          footer={
            pendingImport ? (
              <>
                <Button
                  variant="secondary"
                  onClick={() => {
                    setImportDialogOpen(false);
                    setPendingImport(null);
                  }}
                >
                  Cancel
                </Button>
                <Button
                  variant="danger"
                  disabled={!pendingImport.confirmed}
                  onClick={confirmImport}
                >
                  Replace working copy
                </Button>
              </>
            ) : (
              <Button variant="secondary" onClick={() => setImportDialogOpen(false)}>
                Close
              </Button>
            )
          }
        >
          {pendingImport ? (
            <div className="space-y-4">
              <dl className="grid grid-cols-3 gap-px border border-line bg-line">
                {[
                  ["Articles", pendingImport.store.articles.length],
                  ["Reviews", pendingImport.store.reviews.length],
                  ["Vehicles", pendingImport.store.vehicles.length],
                ].map(([label, value]) => (
                  <div key={label} className="bg-white p-3">
                    <dt className="font-mono text-[0.5rem] uppercase tracking-[0.12em] text-graphite">
                      {label}
                    </dt>
                    <dd className="mt-1 text-lg font-semibold tabular-nums">{value}</dd>
                  </div>
                ))}
              </dl>
              <InlineNotice tone="warning">
                Importing does not publish anything. It only replaces the local working copy in
                this browser. Category, partner, reference and homepage settings in the bundle
                will also be applied.
              </InlineNotice>
              <label className="flex items-start gap-2.5 text-xs leading-relaxed text-ink">
                <input
                  type="checkbox"
                  checked={pendingImport.confirmed}
                  onChange={(event) =>
                    setPendingImport({ ...pendingImport, confirmed: event.target.checked })
                  }
                  className="mt-0.5 h-4 w-4 accent-[#C2462B]"
                />
                <span>
                  I understand this replaces the current local working copy. I have exported a
                  backup if I need one.
                </span>
              </label>
            </div>
          ) : (
            <ul className="list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-accent-deep">
              {importErrors.map((error) => (
                <li key={error}>{error}</li>
              ))}
            </ul>
          )}
        </Dialog>

        <Dialog
          open={resetOpen}
          onClose={() => setResetOpen(false)}
          title="Reset the working copy?"
          description="Discard local edits and restore the desk from the published content. This cannot be undone unless you exported a bundle first."
          footer={
            <>
              <Button variant="secondary" onClick={() => setResetOpen(false)}>
                Keep editing
              </Button>
              <Button
                variant="danger"
                onClick={() => {
                  clearStore();
                  setStore(cloneStore(seedStore));
                  setSavedAt(null);
                  setStorageError(null);
                  setResetOpen(false);
                  notify("Working copy reset to the published content.", "info");
                }}
              >
                Reset working copy
              </Button>
            </>
          }
        >
          <p className="text-sm leading-relaxed text-graphite">
            The desk will be restored from the {seedStore.articles.length} published articles,{" "}
            {seedStore.reviews.length} reviews and {seedStore.vehicles.length} vehicles currently
            in the project. Your local edits will be cleared from this browser.
          </p>
        </Dialog>
      </div>
    </AdminContext.Provider>
  );
}
