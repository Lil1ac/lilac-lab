"use client";

import { useRef, useState } from "react";
import { validateContentPayload } from "@/lib/admin/validateContent";
import type { Project } from "@/lib/types";
import { AdminPassword } from "./AdminPassword";
import { saveContent } from "./adminApi";

const inputClass = "mt-2 w-full rounded-md border border-cyan-200/15 bg-slate-950/60 px-3 py-2 text-cyan-50";

// 输入时保留空行与尾部分隔符。保存时再转回 JSON 数组，避免光标跳动。
type Draft = Omit<Project, "details" | "tags"> & { tags: string; details?: string };
type Row = { id: number; draft: Draft };

function draftRow(project: Project, id: number): Row {
  const { tags, details, ...rest } = project;
  return { id, draft: { ...rest, tags: tags.join(", "), details: details?.join("\n") } };
}

function serialize({ draft }: Row): Project {
  const { tags, details, ...rest } = draft;
  return {
    ...rest,
    slug: rest.slug.trim(),
    href: rest.href.trim(),
    category: rest.category?.trim() || undefined,
    cover: rest.cover?.trim() || undefined,
    result: rest.result?.trim() || undefined,
    tags: tags.split(/[,，]/).map((tag) => tag.trim()).filter(Boolean),
    details: details?.split("\n").map((paragraph) => paragraph.trim()).filter(Boolean)
  };
}

export function ProjectsEditor({ initialProjects }: { initialProjects: Project[] }) {
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState("");
  const [saving, setSaving] = useState(false);
  const [rows, setRows] = useState(() => initialProjects.map(draftRow));
  // 标识符可编辑，不适合作为 React key。每个草稿使用独立且稳定的编号。
  const nextId = useRef(initialProjects.length);

  function update(id: number, change: Partial<Draft>) {
    setStatus("");
    setRows((current) => current.map((row) =>
      row.id === id ? { ...row, draft: { ...row.draft, ...change } } : row
    ));
  }

  function addProject() {
    const row = draftRow({
      title: "", slug: "", href: "", tags: [], description: "", featured: false,
      updatedAt: new Date().toLocaleDateString("sv-SE")
    }, nextId.current++);
    setRows((current) => [...current, row]);
    setStatus("");
  }

  async function handleSave() {
    const projects = rows.map(serialize);
    const seen = new Set<string>();
    for (const [index, project] of projects.entries()) {
      const name = project.title.trim() || `第 ${index + 1} 个项目`;
      if (!project.title.trim() || !project.slug || !project.description.trim()) {
        setStatus(`请填写「${name}」的项目名称、标识符和简介。`);
        return;
      }
      if (seen.has(project.slug)) {
        setStatus(`「${name}」的标识符与其他项目重复，请换一个。`);
        return;
      }
      seen.add(project.slug);
      if (!project.details?.length && !project.href) {
        setStatus(`请为「${name}」填写公开链接或案例正文。`);
        return;
      }
      if (!validateContentPayload("content/projects.json", [project])) {
        setStatus(`请检查「${name}」的标识符、封面路径和链接格式。`);
        return;
      }
    }

    setSaving(true);
    setStatus("正在提交到 GitHub…");
    try {
      await saveContent({
        password, file: "content/projects.json", data: projects, message: "content: update projects"
      });
      setStatus("已提交到 GitHub。请同步本地分支或重新部署以查看更改。");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "保存失败");
    } finally {
      setSaving(false);
    }
  }

  return (
    <fieldset disabled={saving} className="min-w-0 space-y-4">
      <legend className="sr-only">项目列表</legend>
      {rows.map(({ id, draft }) => (
        <details key={id} className="panel rounded-lg p-5" open={id >= initialProjects.length}>
          <summary className="cursor-pointer break-words font-semibold text-cyan-50">
            {draft.title || "新项目"}
            {draft.featured && <span className="ml-3 inline-block text-sm font-normal text-cyan-200">首页精选</span>}
          </summary>
          <div className="mt-5 grid gap-4 text-sm text-slate-300 md:grid-cols-2">
            <label>项目名称
              <input className={inputClass} value={draft.title} onChange={(e) => update(id, { title: e.target.value })} />
            </label>
            <label>标识符（唯一，仅限英文字母、数字、连字符和下划线）
              <input className={inputClass} value={draft.slug} onChange={(e) => update(id, { slug: e.target.value })} />
            </label>
            <label className="md:col-span-2">项目简介
              <textarea className={inputClass} rows={3} value={draft.description} onChange={(e) => update(id, { description: e.target.value })} />
            </label>
            <label>分类
              <input className={inputClass} value={draft.category ?? ""} onChange={(e) => update(id, { category: e.target.value })} />
            </label>
            <label>技术标签（用逗号分隔）
              <input className={inputClass} value={draft.tags} onChange={(e) => update(id, { tags: e.target.value })} />
            </label>
            <label>更新日期
              <input type="date" className={inputClass} value={draft.updatedAt} onChange={(e) => update(id, { updatedAt: e.target.value })} />
            </label>
            <label>封面路径（使用 public/art 目录下已有的图片）
              <input className={inputClass} placeholder="/art/example.webp" value={draft.cover ?? ""} onChange={(e) => update(id, { cover: e.target.value })} />
            </label>
            <label className="md:col-span-2">公开链接（有案例正文时可留空）
              <input className={inputClass} placeholder="https://github.com/..." value={draft.href} onChange={(e) => update(id, { href: e.target.value })} />
            </label>
            <label className="md:col-span-2">案例正文（每行一段，小标题以「## 」开头）
              <textarea className={inputClass} rows={6} value={draft.details ?? ""} onChange={(e) => update(id, { details: e.target.value })} />
            </label>
            <label className="md:col-span-2">案例评测结果（选填，请注明测试条件）
              <textarea className={inputClass} rows={3} value={draft.result ?? ""} onChange={(e) => update(id, { result: e.target.value })} />
            </label>
          </div>
          <div className="mt-4 flex items-center justify-between gap-3">
            <label className="flex items-center gap-2 text-sm text-slate-300">
              <input type="checkbox" checked={draft.featured} onChange={(e) => update(id, { featured: e.target.checked })} />
              加入首页精选
            </label>
            <button type="button" onClick={() => {
              setRows((current) => current.filter((row) => row.id !== id));
              setStatus("已从草稿中移除项目，保存后生效。");
            }} className="rounded-md border border-red-300/20 px-3 py-2 text-sm text-red-100">
              移除项目
            </button>
          </div>
        </details>
      ))}
      <div className="panel rounded-lg p-5">
        <div className="grid gap-4 md:grid-cols-[1fr_auto_auto]">
          <AdminPassword password={password} onPasswordChange={setPassword} />
          <button type="button" onClick={addProject} className="self-end rounded-md border border-cyan-200/20 px-5 py-2 text-cyan-100">
            新增项目
          </button>
          <button type="button" onClick={handleSave} className="self-end rounded-md bg-cyan-300/15 px-5 py-2 text-cyan-50 hover:bg-cyan-300/25">
            保存到 GitHub
          </button>
        </div>
        <p role="status" className="text-sm text-slate-300 empty:hidden mt-4">{status}</p>
      </div>
    </fieldset>
  );
}
