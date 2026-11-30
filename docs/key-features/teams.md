---
sidebar_position: 7
title: Teams
description: Collaborate on street designs with team projects, private team-only scenes, a shared asset library, and pooled AI rendering tokens.
---

# Teams

3DStreet Teams gives planning departments, consulting firms, transit agencies, advocacy groups, and university classes a shared workspace to design, review, and render street projects together. Every member on a seat automatically gets your team's **Pro** or **Max** features — along with shared projects, private visibility, a shared asset library, and pooled AI tokens.

---

## Why use a team

### Team projects

Organize your work into shared **team projects** — by corridor, client, phase, or semester (for example, *Main Street Corridor* or *Fall Studio*).

- Scenes created inside a team belong to the team rather than an individual account, so work stays with your organization even when people change roles or leave.
- Move existing personal scenes into a team project whenever you're ready, or reorganize scenes between projects at any time.
- Everyone in the team can browse the same project list and jump straight into the latest design.

### Private (team-only) scenes

Keep early design options, internal reviews, and pre-release grant visuals confidential until you're ready to share them publicly. Every team scene supports three visibility levels:

- **Team only (Private)** — Only signed-in members of your team can open and view the scene.
- **Unlisted** — Anyone with the link can view it, while keeping it hidden from public feeds.
- **Public** — Listed in the 3DStreet community feed for anyone to explore.

Moving a personal scene into a team preserves its current visibility (a public scene stays public; a private scene becomes **Team only**). Owners and Managers control visibility changes, remix permissions, and embed controls on team scenes.

### Shared collaboration with your group

Your whole team can open and explore every scene in your projects — and collaborate safely without stepping on each other's toes:

- **One editor at a time** — When you open a team scene to edit, 3DStreet reserves the edit lock for you automatically so two teammates never overwrite each other's changes.
- **Clear status** — If a teammate is currently editing a scene, you'll see who has it open and can still view the scene right away.
- **Manager takeover** — If someone forgets to close a tab, an Owner or Manager can take over editing at any time.

### Team asset library

Upload custom 3D models (`.glb`), street furniture, signage, images, and Gaussian splats once into your **team library**, and every teammate can drag them straight into any scene — no re-uploading files or emailing `.glb` attachments around.

- Pooled storage across the team, with automatic `.glb` optimization (Draco compression, WebP textures, mesh pruning) on every upload.
- Replacing a library file updates it in place across the team's catalog.
- See [Asset System](/docs/key-features/asset-system) for supported formats and optimization details.

### Team AI tokens

Pool monthly AI generation tokens across your entire team for photorealistic snapshots, image modifications, short videos, and 3D Gaussian splats.

- While you're working in an active team, AI generations draw from the **team's shared token wallet** instead of personal tokens.
- Tokens refill automatically on the 1st of each month based on your team's plan and seats (or your site license's custom monthly budget).
- Owners and Managers can see monthly token usage by member and set an optional **per-member monthly cap** so one heavy render session doesn't use the whole team's allowance.
- See [AI Rendering](/docs/key-features/ai-rendering) for available image, video, and splat models.

---

## Managing a team

Open your profile menu in 3DStreet and click **Settings**. Every team you belong to has two sections in the sidebar:

- **Manage \{Team\}** — View members, invite people, change roles, adjust editing permissions, rename the team, or leave the team.
- **Usage and billing · \{Team\}** — View your team's plan, library storage usage, shared AI token balance, and (for Owners and Managers) monthly usage per member, per-member token caps, renewal date, and a **View contract** link when attached to your account.

### Inviting teammates and joining automatically

There are two ways people join a team:

1. **Email invitation** — Owners and Managers can invite one or more email addresses from **Settings → Manage \{Team\}** and pick each person's role. Invitees receive an email and also see pending invitations under **Settings → Profile**, where they can accept or decline. (Invitations expire after 14 days and can be resent or revoked at any time.)
2. **Email domain auto-join** — Teams configured with one or more verified email domains (for example, `example.edu`) automatically add anyone who signs in with a verified email on that domain — including subdomains such as `dept.example.edu` — as a **Member**. You'll see a brief *"Joined \{Team\}"* confirmation the first time you sign in.

If you leave or are removed from a team, you won't be re-added automatically on your next sign-in; an Owner or Manager can invite you back anytime.

---

## Controlling what members can edit

Owners and Managers can tailor editing rules in **Settings → Manage \{Team\}** to fit how the group works:

### What members can edit

- **Every team scene and library asset** *(default)* — Members can edit any scene in the team and rename or replace shared library assets. Best for city departments, consulting teams, and project squads collaborating on shared deliverables.
- **Only scenes and assets they created** — Members can still open and view every scene in the team, but can only edit scenes and library assets they created themselves. Saving changes to someone else's scene creates their own copy inside the team. Best for university classes, workshops, and larger organizations where people work on separate assignments.

Owners and Managers can always edit all team scenes and library assets regardless of this setting. Viewers can never edit.

### Copy to Personal

By default, **Copy to Personal** is turned **off** so team designs stay inside the team. Owners and Managers can turn it **on** if members should be able to copy scenes they created into their Personal workspace (for example, students taking portfolio work with them at the end of a semester).

---

## Team roles

Each person in a team has one of four roles:

| Role | Uses a seat | Gets team's Pro/Max plan | View all team scenes | Edit scenes & assets | Manage team & billing |
| --- | :---: | :---: | :---: | :---: | :---: |
| **Owner** | Yes | Yes | Yes | All team items | Full control (including other Owners) |
| **Manager** | Yes | Yes | Yes | All team items | Invite/remove members, edit permissions, token caps, rename team (cannot change Owners) |
| **Member** | Yes | Yes | Yes | All team items, or own only (per team setting) | Can leave the team |
| **Viewer** | No | No | Yes (including Team only) | Read-only | Can leave the team |

- Every team always keeps **at least one Owner** — the last Owner cannot be removed, demoted, or leave until another Owner is assigned.
- **Viewers** don't consume a paid seat, making it easy to give stakeholders, reviewers, or leadership read-only access to team-only scenes. Viewers keep using their own personal plan when working in their Personal workspace.

---

## Switching workspaces

If you belong to one or more teams, open your profile menu and use the **Working in** switcher to choose between **Personal** and any team you belong to.

Your active workspace controls:

- **Where new scenes are saved** (your Personal scenes vs. the active team's projects)
- **Which asset library uploads go to** (your personal library vs. the team library)
- **Which wallet pays for AI generations** (personal tokens vs. the active team's shared wallet)

The plan badge in the top bar always reflects your active workspace (for example, `PRO · Acme Planning`, `MAX · State U`, or `VIEWER` when your role in the active team is Viewer). Joining your first team makes it your active workspace automatically; after that, your selection stays where you put it until you switch.

---

## Inactive teams

If a team's plan lapses or is paused, the team becomes **inactive (read-only)**:

- **What keeps working:** Your team, members, projects, and scenes stay completely intact. Everyone in the team can still open and view all team scenes (including Team-only scenes), and **Copy to Personal** continues to work if enabled.
- **What pauses:** Creating or editing team scenes, changing visibility or sharing, deleting scenes, uploading or modifying team assets, inviting or joining the team, and spending team AI tokens.
- **No surprise personal charges:** While your active workspace is an inactive team, AI generations are paused rather than silently charging your personal tokens. Switch to **Personal** in the profile menu if you want to run renders using your own account.

As soon as your team's renewal is recorded, full access returns immediately with nothing lost.

---

## Creating a new team

Ready to set up a team for your agency, firm, organization, or classroom? We offer both **seat-based team plans** and **domain site licenses** for schools and larger organizations.

- **[Contact us](/contact)** to schedule a demo or tell us about your team
- Or email **[team@3dstreet.com](mailto:team@3dstreet.com)** with your team name, approximate seat count (or domain for a site license), and whether you'd like **Pro** or **Max**
- See **[Pricing](/pricing)** for current plan features and allowances

---

## Related

- [Asset System](/docs/key-features/asset-system) — uploading, organizing, and optimizing 3D models and media
- [AI Rendering](/docs/key-features/ai-rendering) — photorealistic snapshots, image edits, videos, and Gaussian splats
- [Pricing](/pricing) — compare Free, Pro, Max, and Teams
- [Contact Us](/contact) — schedule a demo or get in touch with the 3DStreet team
