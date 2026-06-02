import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { Resume } from "@/lib/mockData";
import { api, apiBase, norm, normList } from "@/lib/api";

interface State { items: Resume[]; loaded: boolean; }
const initialState: State = { items: [], loaded: false };

export const fetchResumes = createAsyncThunk("resumes/fetch", async () => {
  const res = await api<{ items: any[] }>("/api/resumes");
  return normList(res.items).map((r: any) => ({
    id: r.id,
    name: r.name ?? "Resume",
    tag: r.tag ?? "General",
    atsScore: r.atsScore ?? 0,
    uploadedAt: r.createdAt ?? r.uploadedAt ?? new Date().toISOString(),
    version: r.version ?? 1,
  })) as Resume[];
});

export const uploadResume = createAsyncThunk(
  "resumes/upload",
  async ({ file, tag }: { file: File; tag: string }) => {
    const fd = new FormData();
    fd.append("file", file);
    fd.append("tag", tag);
    // api() handles auth header + FormData (no JSON content-type)
    const token = typeof window !== "undefined" ? localStorage.getItem("careeros_token") : null;
    const r = await fetch(`${apiBase}/api/resumes`, {
      method: "POST",
      body: fd,
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    if (!r.ok) throw new Error(`Upload failed (${r.status})`);
    const json = await r.json();
    const it = norm(json.item);
    return {
      id: it.id,
      name: it.name,
      tag: it.tag ?? tag,
      atsScore: it.atsScore ?? 0,
      uploadedAt: it.createdAt ?? new Date().toISOString(),
      version: it.version ?? 1,
    } as Resume;
  }
);

export const deleteResume = createAsyncThunk("resumes/delete", async (id: string) => {
  await api(`/api/resumes/${id}`, { method: "DELETE" });
  return id;
});

const slice = createSlice({
  name: "resumes",
  initialState,
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchResumes.fulfilled, (s, a) => { s.items = a.payload; s.loaded = true; });
    b.addCase(uploadResume.fulfilled, (s, a) => { s.items.unshift(a.payload); });
    b.addCase(deleteResume.fulfilled, (s, a) => { s.items = s.items.filter(r => r.id !== a.payload); });
  },
});

export default slice.reducer;
