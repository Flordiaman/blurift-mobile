import { useState, useEffect, useCallback } from "react";
import { apiFetch, apiPost, apiPut } from "@/lib/api";
import { Link } from "wouter";
import { ArrowLeft, RefreshCw, RotateCcw, Eye } from "lucide-react";

interface SetupStatus {
  needsSetup: boolean;
  isAdmin: boolean;
}

interface ConfigMeta {
  config: {
    nbaDbPath: string;
    marketsDbPath: string;
    gamesSource: string;
    playersSource: string;
    boxscoresSource: string;
    marketsSource: string;
  };
  lastUpdated: string;
  previousConfig: unknown;
}

export default function AdminPage() {
  const [status, setStatus] = useState<SetupStatus | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [config, setConfig] = useState<ConfigMeta | null>(null);
  const [editConfig, setEditConfig] = useState<ConfigMeta["config"] | null>(null);
  const [saving, setSaving] = useState(false);
  const [tables, setTables] = useState<{ nba: string[]; markets: string[] }>({ nba: [], markets: [] });
  const [preview, setPreview] = useState<{ rows: unknown[]; table: string } | null>(null);

  const checkStatus = useCallback(async () => {
    try {
      const s = await apiFetch<SetupStatus>("/api/admin/setup-status");
      setStatus(s);
      if (s.isAdmin) loadConfig();
    } catch {}
  }, []);

  useEffect(() => { checkStatus(); }, [checkStatus]);

  const loadConfig = async () => {
    try {
      const c = await apiFetch<ConfigMeta>("/api/admin/config");
      setConfig(c);
      setEditConfig({ ...c.config });
      loadTables();
    } catch {}
  };

  const loadTables = async () => {
    try {
      const nba = await apiFetch<string[]>("/api/admin/db/nba/tables").catch(() => []);
      const markets = await apiFetch<string[]>("/api/admin/db/markets/tables").catch(() => []);
      setTables({ nba, markets });
    } catch {}
  };

  const handleSetup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      await apiPost("/api/admin/setup", { email, password });
      checkStatus();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      await apiPost("/api/admin/login", { email, password });
      checkStatus();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleSave = async () => {
    if (!editConfig) return;
    setSaving(true);
    setError("");
    try {
      const result = await apiPut<ConfigMeta>("/api/admin/config", editConfig);
      setConfig(result);
      setEditConfig({ ...result.config });
      loadTables();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleRollback = async () => {
    setError("");
    try {
      const result = await apiPost<ConfigMeta>("/api/admin/config/rollback", {});
      setConfig(result);
      setEditConfig({ ...result.config });
      loadTables();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handlePreview = async (dbKey: string, table: string) => {
    try {
      const rows = await apiFetch<unknown[]>(`/api/admin/db/${dbKey}/preview/${table}`);
      setPreview({ rows, table });
    } catch (err: any) {
      setError(err.message);
    }
  };

  if (!status) return <div className="min-h-screen bg-gray-50 flex items-center justify-center"><p className="text-gray-400">Loading...</p></div>;

  if (status.needsSetup) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="w-full max-w-sm bg-white rounded-xl border border-gray-200 p-6">
          <h1 className="text-xl font-bold mb-1" data-testid="text-admin-setup">Admin Setup</h1>
          <p className="text-xs text-gray-400 mb-6">Create admin account (localhost only)</p>
          {error && <div className="bg-red-50 border border-red-200 text-red-700 text-sm p-3 rounded-lg mb-4" data-testid="text-error">{error}</div>}
          <form onSubmit={handleSetup} className="space-y-4">
            <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full px-3 py-2 border rounded-lg text-sm" data-testid="input-email" />
            <input type="password" placeholder="Password (min 8)" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={8} className="w-full px-3 py-2 border rounded-lg text-sm" data-testid="input-password" />
            <button type="submit" className="w-full bg-blue-500 text-white py-2 rounded-lg font-bold text-sm" data-testid="button-setup">Create Admin</button>
          </form>
        </div>
      </div>
    );
  }

  if (!status.isAdmin) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="w-full max-w-sm bg-white rounded-xl border border-gray-200 p-6">
          <Link href="/games" className="text-blue-500 text-sm flex items-center gap-1 mb-4"><ArrowLeft size={14} /> Back</Link>
          <h1 className="text-xl font-bold mb-1">Admin Login</h1>
          {error && <div className="bg-red-50 border border-red-200 text-red-700 text-sm p-3 rounded-lg mb-4" data-testid="text-error">{error}</div>}
          <form onSubmit={handleLogin} className="space-y-4">
            <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full px-3 py-2 border rounded-lg text-sm" data-testid="input-email" />
            <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required className="w-full px-3 py-2 border rounded-lg text-sm" data-testid="input-password" />
            <button type="submit" className="w-full bg-blue-500 text-white py-2 rounded-lg font-bold text-sm" data-testid="button-login">Sign In</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto p-4">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Link href="/games" className="text-blue-500" data-testid="link-back"><ArrowLeft size={20} /></Link>
            <h1 className="text-xl font-bold">Admin Panel</h1>
          </div>
          <button onClick={loadConfig} className="text-gray-400 hover:text-gray-600" data-testid="button-refresh"><RefreshCw size={18} /></button>
        </div>

        {error && <div className="bg-red-50 border border-red-200 text-red-700 text-sm p-3 rounded-lg mb-4" data-testid="text-error">{error}</div>}

        {editConfig && (
          <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
            <h2 className="font-bold text-sm uppercase tracking-wider text-gray-500 mb-4">Database Paths</h2>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-gray-400 mb-1">NBA Database Path</label>
                <input
                  value={editConfig.nbaDbPath}
                  onChange={(e) => setEditConfig({ ...editConfig, nbaDbPath: e.target.value })}
                  placeholder="E:\Blurift\src\nba.sqlite"
                  className="w-full px-3 py-2 border rounded-lg text-sm font-mono"
                  data-testid="input-nba-db-path"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 mb-1">Markets Database Path</label>
                <input
                  value={editConfig.marketsDbPath}
                  onChange={(e) => setEditConfig({ ...editConfig, marketsDbPath: e.target.value })}
                  placeholder="E:\Blurift\server\markets.sqlite"
                  className="w-full px-3 py-2 border rounded-lg text-sm font-mono"
                  data-testid="input-markets-db-path"
                />
              </div>
            </div>

            <h2 className="font-bold text-sm uppercase tracking-wider text-gray-500 mt-6 mb-4">Data Sources (Table / View Names)</h2>
            <div className="space-y-3">
              {(["gamesSource", "playersSource", "boxscoresSource", "marketsSource"] as const).map((field) => (
                <div key={field}>
                  <label className="block text-xs font-bold text-gray-400 mb-1">
                    {field.replace("Source", "").toUpperCase()} Source
                  </label>
                  <div className="flex gap-2">
                    <input
                      value={editConfig[field]}
                      onChange={(e) => setEditConfig({ ...editConfig, [field]: e.target.value })}
                      className="flex-1 px-3 py-2 border rounded-lg text-sm font-mono"
                      data-testid={`input-${field}`}
                    />
                    {field !== "marketsSource" && tables.nba.length > 0 && (
                      <select
                        value=""
                        onChange={(e) => {
                          if (e.target.value) setEditConfig({ ...editConfig, [field]: e.target.value });
                        }}
                        className="px-2 py-2 border rounded-lg text-xs text-gray-500"
                        data-testid={`select-${field}`}
                      >
                        <option value="">Pick...</option>
                        {tables.nba.map((t) => <option key={t} value={t}>{t}</option>)}
                      </select>
                    )}
                    {field === "marketsSource" && tables.markets.length > 0 && (
                      <select
                        value=""
                        onChange={(e) => {
                          if (e.target.value) setEditConfig({ ...editConfig, [field]: e.target.value });
                        }}
                        className="px-2 py-2 border rounded-lg text-xs text-gray-500"
                        data-testid={`select-${field}`}
                      >
                        <option value="">Pick...</option>
                        {tables.markets.map((t) => <option key={t} value={t}>{t}</option>)}
                      </select>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={handleSave}
                disabled={saving}
                className="flex-1 bg-blue-500 text-white py-2 rounded-lg font-bold text-sm disabled:opacity-50"
                data-testid="button-save-config"
              >
                {saving ? "Saving..." : "Save Configuration"}
              </button>
              {config?.previousConfig && (
                <button
                  onClick={handleRollback}
                  className="flex items-center gap-1 px-4 py-2 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50"
                  data-testid="button-rollback"
                >
                  <RotateCcw size={14} /> Rollback
                </button>
              )}
            </div>

            {config?.lastUpdated && (
              <p className="text-xs text-gray-400 mt-3">
                Last updated: {new Date(config.lastUpdated).toLocaleString()}
              </p>
            )}
          </div>
        )}

        {(tables.nba.length > 0 || tables.markets.length > 0) && (
          <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
            <h2 className="font-bold text-sm uppercase tracking-wider text-gray-500 mb-4">Available Tables & Views</h2>
            {tables.nba.length > 0 && (
              <div className="mb-4">
                <h3 className="text-xs font-bold text-gray-400 mb-2">NBA Database</h3>
                <div className="flex flex-wrap gap-2">
                  {tables.nba.map((t) => (
                    <button
                      key={t}
                      onClick={() => handlePreview("nba", t)}
                      className="flex items-center gap-1 px-2 py-1 bg-gray-100 rounded text-xs font-mono hover:bg-blue-50"
                      data-testid={`button-preview-nba-${t}`}
                    >
                      <Eye size={12} /> {t}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {tables.markets.length > 0 && (
              <div>
                <h3 className="text-xs font-bold text-gray-400 mb-2">Markets Database</h3>
                <div className="flex flex-wrap gap-2">
                  {tables.markets.map((t) => (
                    <button
                      key={t}
                      onClick={() => handlePreview("markets", t)}
                      className="flex items-center gap-1 px-2 py-1 bg-gray-100 rounded text-xs font-mono hover:bg-blue-50"
                      data-testid={`button-preview-markets-${t}`}
                    >
                      <Eye size={12} /> {t}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {preview && (
          <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-sm">Preview: <span className="font-mono text-blue-500">{preview.table}</span></h2>
              <button onClick={() => setPreview(null)} className="text-gray-400 text-xs">Close</button>
            </div>
            <div className="overflow-x-auto">
              {preview.rows.length === 0 ? (
                <p className="text-sm text-gray-400">No rows</p>
              ) : (
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b">
                      {Object.keys(preview.rows[0] as Record<string, unknown>).map((col) => (
                        <th key={col} className="text-left p-2 font-mono text-gray-500">{col}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {preview.rows.map((row, i) => (
                      <tr key={i} className="border-b border-gray-100">
                        {Object.values(row as Record<string, unknown>).map((val, j) => (
                          <td key={j} className="p-2 font-mono truncate max-w-[200px]">{String(val ?? "")}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
