# Lilac Lab

[Website](https://lilac-lab.vercel.app/) · [Projects](https://lilac-lab.vercel.app/projects) · [Notes](https://lilac-lab.vercel.app/blog) · [Résumé](https://lilac-lab.vercel.app/about) · [中文](README.md)

A developer portfolio covering Java backend systems and AI agents. Project write-ups link to engineering notes and evaluation results. The site includes light and dark themes and a printable public résumé.

## Selected projects

- [Kazami](https://lilac-lab.vercel.app/projects/kazami) works on GitHub issues in isolated Git worktrees and tests proposed patches against the original code.
- [Agent workflow training platform](https://lilac-lab.vercel.app/projects/workflow-lab) supports visual workflow editing, live node output and automatic grading. The case study compares grading times under staggered and simultaneous submissions.
- [Interview Workbench](https://lilac-lab.vercel.app/projects/interview-workbench) links each application to a résumé version and interview history, with page numbers and timestamps for study material.

## Development

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Public pages use local JSON, illustrations and fonts. They work without GitHub credentials.

## Routes

- `/` highlights projects, experiments, engineering notes and technical skills.
- `/projects` filters the full project list. Entries with a case study open at `/projects/[slug]`.
- `/blog` lists notes. Entries with body text open at `/blog/[slug]`.
- `/about` contains the printable public résumé.
- `/admin` manages content. Saving writes a GitHub commit when configured.

## Maintenance

Use `npm run lint`, `npm test` and `npm run build` for verification, then `npm start` to preview. See the [content guide](docs/content-guide.md), [deployment checklist](docs/deployment.md) and [illustration prompts](docs/artwork.md).
