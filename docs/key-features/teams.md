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

- **Only your team** — Only signed-in members of your team can open the scene. New team scenes start this way.
- **Anyone with the link** — Anyone with the link can open it, but it is not listed in the community scenes.
- **Public** — Anyone can open it, and it is listed in the community scenes.

Choose the level under **General access** in the **Share** dialog. Owners and Managers can change it on any team scene. Members can share a team scene outside the team only if an Owner or Manager turns on **Members can make scenes public**.

A scene you move into a team keeps its visibility, with two exceptions: a private scene opens for your team, and a public or unlisted scene moved by a Member who can't publish becomes team-only. A scene can't be moved back out of a team.

See [Sharing and Privacy](/docs/3dstreet-editor/sharing-and-privacy) for what each level covers.

### Shared collaboration with your group

Your whole team can open and explore every scene in your projects — and collaborate safely without stepping on each other's toes:

- **One editor at a time** — When you open a team scene to edit, 3DStreet reserves the edit lock for you automatically so two teammates never overwrite each other's changes.
- **Clear status** — If a teammate is currently editing a scene, you'll see who has it open and can still view the scene right away.
- **Manager takeover** — If someone forgets to close a tab, an Owner or Manager can take over editing at any time.

### Team asset library

Upload custom 3D models (`.glb`), street furniture, signage, images, and Gaussian splats once into your **team library**, and every teammate can drag them straight into any scene — no re-uploading files or emailing `.glb` attachments around.

- Pooled storage across the team, with automatic `.glb` optimization (Draco compression, WebP textures, mesh pruning) on every upload.
- Replacing a library file updates it in place across the team's catalog.
- Team scenes use only assets from the team library, so they keep working for everyone when someone leaves.
- Images, videos, and models you generate with AI are saved to **My assets** first. To share one, open it and choose **Add to team library**.
- See [Asset System](/docs/key-features/asset-system) for supported formats and optimization details.

### Team AI tokens

Pool monthly AI generation tokens across your entire team for photorealistic snapshots, image modifications, short videos, and 3D Gaussian splats.

- If you have a seat in an active team, the **team's shared tokens** pay for your AI generations, in team scenes and your personal ones.
- The team's tokens refill each month, up to the monthly amount in your team's agreement.
- Owners and Managers can see monthly token usage by member and set an optional **per-member monthly cap** so one heavy render session doesn't use the whole team's allowance.
- See [AI Rendering](/docs/key-features/ai-rendering) for available image, video, and splat models.

---

## Managing a team

Open your profile menu in 3DStreet and click **Settings**. Each team you belong to has its own page under **Teams**, where you can see:

- Your role, and the team's plan, seats, library storage, and AI tokens
- The members list, with invitations and roles (Owners and Managers)
- What members can edit and share, and the monthly token limit per member (Owners and Managers)
- The paid-through date and **View contract** link, when available (Owners)

Viewers see only the team's name and their own role.

### Inviting teammates and joining automatically

There are two ways people join a team:

1. **Email invitation** — Owners and Managers can invite one or more email addresses from the team's page in **Settings** and pick each person's role. Invitees receive an email and also see pending invitations under **Settings → Teams**, where they can accept or decline. (Invitations expire after 7 days and can be resent or revoked at any time.)
2. **Email domain auto-join** — Teams configured with one or more verified email domains (for example, `example.edu`) automatically add anyone who signs in with a verified email on that domain — including subdomains such as `dept.example.edu` — as a **Member**. You'll see a message that you joined the team when you sign in.

If you leave or are removed from a team, you won't be re-added automatically on your next sign-in; an Owner or Manager can invite you back anytime.

---

## Controlling what members can edit

Owners and Managers can set these rules on the team's page in **Settings**:

### What members can edit

- **All team scenes and library assets** *(default)* — Members can edit any scene in the team and rename or replace shared library assets. Best for city departments, consulting teams, and project squads collaborating on shared deliverables.
- **Only the scenes and assets they created** — Members can still open and view every scene in the team, but can only edit scenes and library assets they created themselves. Saving changes to someone else's scene creates their own copy inside the team. Best for university classes, workshops, and larger organizations where people work on separate assignments.

Owners and Managers can always edit all team scenes and library assets regardless of this setting. Viewers can never edit.

### Copy to Personal

Owners and Managers can always copy team scenes they created to their Personal workspace. Members can do so only if **Members can copy the scenes they created to Personal** is on. It is off by default. Turning it on suits students who take portfolio work with them at the end of a semester.

The team keeps the original. The copy is private if the person has Pro, and public if they don't.

### Sharing outside the team

**Members can make scenes public** is off by default, so only Owners and Managers can make a team scene public or share it by link.

### Names and email addresses

Members see each other's public @usernames. Turn on **Members can see each other's names and email addresses** to show more. Owners and Managers always see them, and Viewers never see other people.

---

## Team roles

Each person in a team has one of four roles:

| Role | Uses a seat | Gets team's Pro/Max plan | View all team scenes | Edit scenes & assets | Manage team & billing |
| --- | :---: | :---: | :---: | :---: | :---: |
| **Owner** | Yes | Yes | Yes | All team items | Full control (including other Owners) |
| **Manager** | Yes | Yes | Yes | All team items | Invite and remove members, edit permissions, set token limits, rename the team (cannot change Owners) |
| **Member** | Yes | Yes | Yes | All team items, or own only (per team setting) | Can leave the team |
| **Viewer** | No | No | Yes (including Team only) | Read-only | Can leave the team |

- Every team always keeps **at least one Owner** — the last Owner cannot be removed, demoted, or leave until another Owner is assigned.
- **Viewers** don't consume a paid seat, making it easy to give stakeholders, reviewers, or leadership read-only access to team-only scenes. Viewers keep using their own personal plan when working in their Personal workspace.

---

## Switching workspaces

If you belong to one or more teams, open your profile menu and use the **Working in** switcher to choose between **Personal** and any team you belong to.

Your active workspace controls:

- **Where new scenes are saved** (your Personal scenes vs. the active team's projects)
- **Which asset library opens first** in the Assets panel (yours or the team's)
- **Which team pays for AI generations**, if you have a seat in more than one

The plan badge in the top bar always reflects your active workspace (for example, `PRO · Acme Planning`, or `VIEWER · Acme Planning` if you are a Viewer). Joining your first team makes it your active workspace automatically; after that, your selection stays where you put it until you switch.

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

- [Sharing and Privacy](/docs/3dstreet-editor/sharing-and-privacy) — who can open your scenes
- [Asset System](/docs/key-features/asset-system) — uploading, organizing, and optimizing 3D models and media
- [AI Rendering](/docs/key-features/ai-rendering) — photorealistic snapshots, image edits, videos, and Gaussian splats
- [Pricing](/pricing) — compare Free, Pro, Max, and Teams
- [Contact Us](/contact) — schedule a demo or get in touch with the 3DStreet team
