<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep impact diagnostics and measurable objectives separate from the project’s existing impact indicators; only project owners edit them, and objective links must stay within the same project to preserve evidence integrity.
- Collaboration posture (project_reciprocity) and cooperation charters (cooperation_charters) live in their own tables; scoring rules are in src/lib/reciprocity.ts so UI and tests share one definition.
- Localize presentation text through the shared language context and static catalogs; preserve original records, identifiers and scoring inputs so changing language never changes project data or evidence.
- Partner portals are a branded filter over shared projects (config in src/lib/partners.ts), never separate copies of project data, so one fiche serves every cofunder.
- Agenda: project events live in events (visibility public/private, owner-managed); partner events in partner_events, managed by partner_members (admin-assigned); src/lib/agenda.ts merges both so global, partner and project agendas share one filter.
- Partner membership tiers, AI pack pricing and the budget simulator live in src/lib/economic-model.ts so the /territoire page and tests share one definition.
- Student-entrepreneur compass lives in student_compass (private to the student; readable by univ-reunion partner_members only when shared_with_tutor); journey step rules in src/lib/compass.ts so UI and tests agree.
- Explainer video catalogue lives in src/lib/videos.ts (videos as Lovable asset pointers, one entry per film with language versions) so /videos and the home strip share one list.

- Partner membership requests live in partner_applications (anyone inserts, admins read) via /devenir-partenaire, priced from src/lib/economic-model.ts.
- Assisted deposits validate the fiche and all eight impact axes through project-draft.ts; merge suggestions by field while preserving manual edits, so AI estimates cannot overwrite owner input or masquerade as measured results.
