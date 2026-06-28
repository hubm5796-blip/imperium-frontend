'use client';
import { useState, useCallback, useRef, useEffect, useMemo } from 'react';
import { Save, RefreshCw, AlertTriangle, CheckCircle, XCircle, Search, Code, List as ListIcon, ChevronDown, ChevronRight } from 'lucide-react';

function authHeader() {
  // httpOnly cookies sent automatically with credentials: 'include'
  return {};
}

function Toast({ msg, type }) {
  if (!msg) return null;
  const c = { success: '#10b981', error: '#ef4444', warn: '#f59e0b' }[type] || '#10b981';
  const icons = { success: CheckCircle, error: XCircle, warn: AlertTriangle };
  const I = icons[type] || CheckCircle;
  return (
    <div style={{ position: 'fixed', bottom: '2rem', right: '2rem', zIndex: 9999, display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '1rem 1.5rem', borderRadius: '12px', backgroundColor: 'rgba(10,15,25,0.97)', border: `1px solid ${c}55`, color: '#fff', fontSize: '0.9rem', maxWidth: '480px', boxShadow: '0 12px 40px rgba(0,0,0,0.5)' }}>
      <I size={18} color={c} /><span style={{ flex: 1 }}>{msg}</span>
    </div>
  );
}

const decodeBase64 = (b64) => {
  if (!b64) return '';
  try { return decodeURIComponent(escape(atob(b64))); } catch { try { return atob(b64); } catch { return ''; } }
};

// Pretty-print a dot-notation leaf label, e.g. "afk-mining.view-lock-degrees" → "view-lock-degrees"
const leafLabel = (key, prefix) => {
  let k = key;
  if (prefix && k.startsWith(prefix + '.')) k = k.slice(prefix.length + 1);
  const parts = k.split('.');
  return parts[parts.length - 1];
};

const sectionOf = (key, prefix) => {
  let k = key;
  if (prefix && k.startsWith(prefix + '.')) k = k.slice(prefix.length + 1);
  const idx = k.indexOf('.');
  return idx === -1 ? '·' : k.slice(0, idx);
};

function Toggle({ value, disabled, onChange }) {
  return (
    <button
      type="button" disabled={disabled}
      onClick={() => !disabled && onChange(!value)}
      style={{
        width: '44px', height: '24px', borderRadius: '999px', border: 'none', position: 'relative',
        cursor: disabled ? 'not-allowed' : 'pointer', transition: 'all 0.2s',
        backgroundColor: value ? 'rgba(16,185,129,0.85)' : 'rgba(255,255,255,0.12)', opacity: disabled ? 0.5 : 1,
      }}>
      <span style={{ position: 'absolute', top: '3px', left: value ? '23px' : '3px', width: '18px', height: '18px', borderRadius: '50%', backgroundColor: '#fff', transition: 'left 0.2s', boxShadow: '0 1px 3px rgba(0,0,0,0.4)' }} />
    </button>
  );
}

// One typed config row.
function ConfigRow({ entry, prefix, dirty, onChange, disabled }) {
  const { key, type, value } = entry;
  const label = leafLabel(key, prefix);
  const common = {
    backgroundColor: disabled ? 'transparent' : 'rgba(0,0,0,0.35)',
    border: `1px solid ${dirty ? 'rgba(245,158,11,0.5)' : (disabled ? 'rgba(255,255,255,0.04)' : 'rgba(56,189,248,0.18)')}`,
    borderRadius: '7px', color: '#e2e8f0', padding: '0.4rem 0.6rem', fontFamily: 'monospace', fontSize: '0.82rem', outline: 'none',
  };

  let control;
  if (type === 'boolean') {
    control = <Toggle value={!!value} disabled={disabled} onChange={(v) => onChange(key, v)} />;
  } else if (type === 'number') {
    control = (
      <input type="number" step="any" defaultValue={value} readOnly={disabled}
        onChange={(e) => onChange(key, e.target.value === '' ? '' : Number(e.target.value))}
        style={{ ...common, width: '160px' }} />
    );
  } else if (type === 'list') {
    control = (
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', alignItems: 'center' }}>
        {(Array.isArray(value) ? value : []).map((it, i) => (
          <span key={i} style={{ fontFamily: 'monospace', fontSize: '0.75rem', color: '#cbd5e1', backgroundColor: 'rgba(56,189,248,0.08)', border: '1px solid rgba(56,189,248,0.15)', borderRadius: '5px', padding: '0.1rem 0.45rem' }}>{String(it)}</span>
        ))}
        {(!Array.isArray(value) || value.length === 0) && <span style={{ color: '#475569', fontSize: '0.78rem' }}>empty</span>}
        <span title="Lists are editable from the Raw YAML view" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.2rem', color: '#64748b', fontSize: '0.68rem', marginLeft: '0.25rem' }}><ListIcon size={11} /> list</span>
      </div>
    );
  } else {
    control = (
      <input type="text" defaultValue={String(value ?? '')} readOnly={disabled}
        onChange={(e) => onChange(key, e.target.value)}
        style={{ ...common, flex: 1, minWidth: '220px' }} />
    );
  }

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.5rem 0.25rem', borderBottom: '1px solid rgba(255,255,255,0.035)' }}>
      <div style={{ minWidth: '230px', maxWidth: '230px' }}>
        <div style={{ color: dirty ? '#fbbf24' : '#e2e8f0', fontWeight: 600, fontSize: '0.85rem' }}>{label}{dirty && <span style={{ color: '#f59e0b', marginLeft: '0.3rem' }}>•</span>}</div>
        <div title={key} style={{ color: '#475569', fontFamily: 'monospace', fontSize: '0.68rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{key}</div>
      </div>
      <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-start' }}>{control}</div>
    </div>
  );
}

/**
 * ConfigEditor — typed, searchable editor for a single plugin config file.
 *
 * Props:
 *   filename     string    — e.g. "modules/anticheat.yml" or "compensation.yml"
 *   configKey    string    — optional top-level key prefix to scope the view (e.g. "afk-mining")
 *   readonly     boolean   — force read-only even if the file is writable
 *   extraContent ReactNode — optional JSX rendered below the editor
 */
export default function ConfigEditor({ filename, configKey = null, readonly = false, extraContent = null }) {
  const [entries, setEntries] = useState([]);     // [{key, type, value}]
  const [rawYaml, setRawYaml] = useState('');
  const [rawDraft, setRawDraft] = useState('');   // editable copy of rawYaml
  const [writable, setWritable] = useState(false);
  const [pending, setPending] = useState({});     // fullKey -> new value
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);
  const [loaded, setLoaded] = useState(false);
  const [view, setView] = useState('form');        // 'form' | 'raw'
  const [search, setSearch] = useState('');
  const [collapsed, setCollapsed] = useState({});
  const toastRef = useRef(null);

  const showToast = useCallback((msg, type = 'success') => {
    setToast({ msg, type });
    clearTimeout(toastRef.current);
    toastRef.current = setTimeout(() => setToast(null), 5000);
  }, []);

  const editable = !readonly && writable;

  const loadConfig = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/config?file=${encodeURIComponent(filename)}`, { credentials: 'include' });
      const data = await res.json();
      if (!res.ok) { showToast(data.error || 'Failed to load config', 'error'); return; }
      const env = data[filename] || {};
      const keys = env.keys || {};
      let list = Object.entries(keys).map(([k, meta]) => ({ key: k, type: meta?.type || 'string', value: meta?.value }));
      if (configKey) list = list.filter(e => e.key === configKey || e.key.startsWith(configKey + '.'));
      list.sort((a, b) => a.key.localeCompare(b.key));
      setEntries(list);
      const decoded = decodeBase64(env.raw_yaml);
      setRawYaml(decoded);
      setRawDraft(decoded);
      setWritable(!!env.writable);
      setPending({});
      setLoaded(true);
    } catch (err) { showToast(err.message, 'error'); }
    finally { setLoading(false); }
  }, [filename, configKey, showToast]);

  // Auto-load on mount / when the target file changes.
  useEffect(() => { setLoaded(false); loadConfig(); }, [loadConfig]);

  const handleChange = useCallback((key, value) => {
    setPending(prev => ({ ...prev, [key]: value }));
  }, []);

  const handleSave = useCallback(async () => {
    const changes = Object.entries(pending);
    if (!editable || changes.length === 0) return;
    setSaving(true);
    let ok = 0, fail = 0, lastErr = '';
    for (const [key, value] of changes) {
      try {
        const res = await fetch('https://api.imperiummc.net/api/config', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({ file: filename, key, value }),
        });
        const data = await res.json();
        if (!res.ok) { fail++; lastErr = data.error || data.hint || 'save failed'; }
        else ok++;
      } catch (err) { fail++; lastErr = err.message; }
    }
    setSaving(false);
    if (fail === 0) { showToast(`Saved ${ok} change${ok === 1 ? '' : 's'} and reloaded`, 'success'); setPending({}); await loadConfig(); }
    else showToast(`${ok} saved, ${fail} failed — ${lastErr}`, ok > 0 ? 'warn' : 'error');
  }, [pending, editable, filename, showToast, loadConfig]);

  const rawDirty = rawDraft !== rawYaml;

  const handleSaveRaw = useCallback(async () => {
    if (!editable || !rawDirty) return;
    setSaving(true);
    try {
      const res = await fetch('https://api.imperiummc.net/api/config/raw', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ file: filename, content: rawDraft }),
      });
      const data = await res.json();
      if (!res.ok) showToast(data.error || 'Save failed', res.status === 400 ? 'warn' : 'error');
      else { showToast('YAML saved and reloaded', 'success'); await loadConfig(); }
    } catch (err) { showToast(err.message, 'error'); }
    finally { setSaving(false); }
  }, [editable, rawDirty, filename, rawDraft, showToast, loadConfig]);

  // Group filtered entries by section.
  const sections = useMemo(() => {
    const q = search.trim().toLowerCase();
    const filtered = q ? entries.filter(e => e.key.toLowerCase().includes(q)) : entries;
    const groups = {};
    for (const e of filtered) {
      const s = sectionOf(e.key, configKey);
      (groups[s] = groups[s] || []).push(e);
    }
    return Object.entries(groups).sort((a, b) => a[0].localeCompare(b[0]));
  }, [entries, search, configKey]);

  const pendingCount = Object.keys(pending).length;
  const roReason = readonly ? 'forced read-only' : (!writable ? 'not in plugin write allowlist' : null);

  return (
    <>
      <Toast msg={toast?.msg} type={toast?.type} />
      <div style={{ backgroundColor: 'rgba(12,16,24,0.82)', borderRadius: '20px', border: '1px solid rgba(56,189,248,0.1)', backdropFilter: 'blur(16px)', overflow: 'hidden' }}>
        {/* Header */}
        <div style={{ padding: '0.9rem 1.25rem', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          <code style={{ color: '#38bdf8', fontSize: '0.85rem', fontWeight: 700, backgroundColor: 'rgba(56,189,248,0.08)', padding: '0.2rem 0.55rem', borderRadius: '5px' }}>{filename}</code>
          {configKey && <span style={{ color: '#475569', fontSize: '0.78rem' }}>→ {configKey}</span>}
          {roReason && <span title={roReason} style={{ color: '#f59e0b', fontSize: '0.72rem', backgroundColor: 'rgba(245,158,11,0.08)', padding: '0.15rem 0.5rem', borderRadius: '4px', border: '1px solid rgba(245,158,11,0.2)' }}>read-only</span>}
          {loaded && !roReason && <span style={{ color: '#10b981', fontSize: '0.72rem', backgroundColor: 'rgba(16,185,129,0.08)', padding: '0.15rem 0.5rem', borderRadius: '4px', border: '1px solid rgba(16,185,129,0.2)' }}>writable</span>}

          <div style={{ marginLeft: 'auto', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            {/* view toggle */}
            <div style={{ display: 'flex', borderRadius: '8px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.08)' }}>
              {['form', 'raw'].map(v => (
                <button key={v} onClick={() => setView(v)} style={{ padding: '0.35rem 0.7rem', border: 'none', cursor: 'pointer', fontSize: '0.75rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.3rem', backgroundColor: view === v ? 'rgba(56,189,248,0.15)' : 'transparent', color: view === v ? '#38bdf8' : '#64748b' }}>
                  {v === 'raw' ? <Code size={12} /> : null}{v === 'form' ? 'Form' : 'Raw YAML'}
                </button>
              ))}
            </div>
            <button onClick={loadConfig} disabled={loading} title="Reload from plugin" style={{ padding: '0.45rem 0.65rem', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.06)', backgroundColor: 'transparent', color: '#64748b', cursor: 'pointer' }}>
              <RefreshCw size={13} style={{ animation: loading ? 'spin 1s linear infinite' : 'none' }} />
            </button>
            {editable && (() => {
              const isRaw = view === 'raw';
              const active = isRaw ? rawDirty : pendingCount > 0;
              const onClick = isRaw ? handleSaveRaw : handleSave;
              return (
                <button onClick={onClick} disabled={saving || !active} style={{ padding: '0.45rem 1rem', borderRadius: '8px', border: `1px solid ${active ? 'rgba(16,185,129,0.4)' : 'rgba(255,255,255,0.05)'}`, backgroundColor: active ? 'rgba(16,185,129,0.12)' : 'transparent', color: active ? '#10b981' : '#334155', cursor: active ? 'pointer' : 'default', fontWeight: 700, fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  {saving ? <RefreshCw size={13} style={{ animation: 'spin 1s linear infinite' }} /> : <Save size={13} />}
                  {saving ? 'Saving…' : (isRaw ? 'Save YAML' : 'Save')}
                  {!isRaw && pendingCount > 0 && !saving && <span style={{ backgroundColor: 'rgba(16,185,129,0.2)', color: '#10b981', borderRadius: '100px', minWidth: '16px', height: '16px', padding: '0 4px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.65rem', fontWeight: 900 }}>{pendingCount}</span>}
                </button>
              );
            })()}
          </div>
        </div>

        {/* Search (form view only) */}
        {view === 'form' && loaded && entries.length > 0 && (
          <div style={{ padding: '0.65rem 1.25rem', borderBottom: '1px solid rgba(255,255,255,0.04)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Search size={14} color="#475569" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder={`Search ${entries.length} settings…`}
              style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', color: '#e2e8f0', fontSize: '0.85rem' }} />
          </div>
        )}

        {/* Body */}
        <div className="cfg-scroll" style={{ padding: view === 'raw' ? 0 : '0.5rem 1.25rem 1rem', maxHeight: '560px', overflowY: 'auto' }}>
          {loading && !loaded ? (
            <div style={{ height: '160px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#334155', gap: '0.5rem' }}>
              <RefreshCw size={16} style={{ animation: 'spin 1s linear infinite' }} /> Loading config…
            </div>
          ) : view === 'raw' ? (
            editable ? (
              <textarea value={rawDraft} onChange={(e) => setRawDraft(e.target.value)} spellCheck={false}
                style={{ width: '100%', minHeight: '480px', resize: 'vertical', border: 'none', outline: 'none', padding: '1.25rem', backgroundColor: 'rgba(0,0,0,0.25)', color: '#cbd5e1', fontFamily: 'monospace', fontSize: '0.78rem', lineHeight: 1.55, whiteSpace: 'pre', overflowWrap: 'normal' }} />
            ) : (
              <pre style={{ margin: 0, padding: '1.25rem', fontFamily: 'monospace', fontSize: '0.78rem', color: '#cbd5e1', whiteSpace: 'pre', overflowX: 'auto', lineHeight: 1.55 }}>{rawYaml || '# (raw YAML unavailable)'}</pre>
            )
          ) : entries.length === 0 ? (
            <div style={{ color: '#334155', fontSize: '0.85rem', padding: '1.5rem 0' }}>No editable settings found in this file.</div>
          ) : (
            sections.map(([section, rows]) => {
              const isCollapsed = collapsed[section];
              return (
                <div key={section} style={{ marginTop: '0.75rem' }}>
                  {section !== '·' && (
                    <div onClick={() => setCollapsed(c => ({ ...c, [section]: !c[section] }))}
                      style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer', color: '#c084fc', fontWeight: 800, fontSize: '0.72rem', letterSpacing: '0.08em', textTransform: 'uppercase', padding: '0.4rem 0.25rem' }}>
                      {isCollapsed ? <ChevronRight size={14} /> : <ChevronDown size={14} />}{section}
                      <span style={{ color: '#475569', fontWeight: 600 }}>({rows.length})</span>
                    </div>
                  )}
                  {!isCollapsed && rows.map(e => (
                    <ConfigRow key={e.key} entry={e} prefix={configKey} dirty={Object.prototype.hasOwnProperty.call(pending, e.key)} onChange={handleChange} disabled={!editable} />
                  ))}
                </div>
              );
            })
          )}
        </div>
      </div>

      {extraContent && <div style={{ marginTop: '1.5rem' }}>{extraContent}</div>}
      <style>{`@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}} .cfg-scroll::-webkit-scrollbar{width:6px} .cfg-scroll::-webkit-scrollbar-track{background:transparent} .cfg-scroll::-webkit-scrollbar-thumb{background:rgba(255,255,255,0.08);border-radius:3px}`}</style>
    </>
  );
}
