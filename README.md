<p align="center">
  <a href="https://www.iemicdc.org/">
    <img src="public/images/iem-icdc-2027-preview.jpg" width="128" alt="IEM-ICDC 2027">
  </a>
</p>

<h1 align="center">IEM-ICDC 2027</h1>

<p align="center">
  5th International Conference on Computational Intelligence,<br>
  Data Science and Cloud Computing
</p>

<p align="center">
  <strong>March 17–19, 2027</strong> &nbsp;·&nbsp; Kolkata, India<br>
  Institute of Engineering &amp; Management, Kolkata
</p>

<p align="center">
  <a href="https://www.iemicdc.org/"><strong>Conference website ↗</strong></a> &nbsp;·&nbsp;
  <a href="https://www.iemicdc.org/papers">Call for papers</a> &nbsp;·&nbsp;
  <a href="https://www.iemicdc.org/papers#dates">Important dates</a> &nbsp;·&nbsp;
  <a href="https://www.iemicdc.org/registrations">Registration</a>
</p>

## Run locally

The official conference website uses Next.js, React, TypeScript and Tailwind CSS.
With Node.js and pnpm installed, run the following from the repository root.

```sh
pnpm install
pnpm dev
```

Open [localhost:3000](http://localhost:3000). Run `pnpm build` to generate the static site in `out/`.

## Update conference content

| Content | Source |
| --- | --- |
| Homepage and deadline announcement | [Home](src/app/page.tsx) |
| Submission timeline and templates | [Call for papers](src/app/papers/page.tsx) |
| Registration details | [Registration](src/app/registrations/page.tsx) |
| Site-wide dates and contact details | [Footer](src/components/Footer.tsx) |

When a deadline changes, update the homepage, submission timeline and footer together.

---

IEM-ICDC 2027 · All rights reserved.
