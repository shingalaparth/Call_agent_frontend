# @voice-bots/client

## 2.11.31

### Patch Changes

- 86aaf54: Fix: First Message Mode

## 2.11.30

### Patch Changes

- acd1aa9: Fix: Assistant Creation.

## 2.11.29

### Patch Changes

- 74959fc: Fix: Index Route.

## 2.11.28

### Patch Changes

- 3ad90c6: hotfix: New sites update.

## 2.11.27

### Patch Changes

- 45e6bff: SignupPage.jsx — Fixed "Log in" link spacing (mt-8 → mt-6) to match LoginPage.jsx.

  RegisterForm.jsx — Fixed "Log in instead" link that was rendering inline with the red error text. Now displays on its own line below the error message.

  Developer.jsx — Added "API Docs" copyable field reading from VITE_API_DOCS_URL env variable.

  build.yaml — Added VITE_API_DOCS_URL secret injection for all 3 environments (dev, staging, prod).

  constants.js + TypeSelection.jsx — Removed school workspace flow; grid updated from 3 → 2 columns accordingly.

- 9a80e6a: org export csv api implmented

## 2.11.26

### Patch Changes

- 128e614: sign up pages done

## 2.11.25

### Patch Changes

- 9370156: csv export hide

## 2.11.24

### Patch Changes

- 477e0d2: Sidebar wallet — shown based on data availability (hasWalletData) instead of route, using org or workspace credit depending on context. Org list page naturally hides it since organizationDetail.data is null there.

  Org Call Stats page — new page at /organization/call-stats with auto-fetched last 30 days data (no filters UI), shows summary + funnel + full call logs table below. Call logs use a separate fetchOrgCallLogs action (v1/admin/call-history/organization), org ID auto-injected via axios header. Filters modal hides assistant/ended reason/structure filters in this context. Transcript sidebar and reprocess both accept workspaceId per row so the correct workspace header is sent for those APIs.

  AdminDashboardFilters cleanup — removed localStorage.getItem("organization") dependency and showOrganization prop since the component is now admin-only.

  buildCallHistoryPayload utility — extracted to callLogsHelpers.js, shared across fetchCallLogs, fetchOrgCallLogs, and fetchCompletedLogs to avoid payload duplication.

- f789df7: updated the packages

## 2.11.23

### Patch Changes

- d24ff63: fixed org not passing for organization pages

## 2.11.22

### Patch Changes

- 1ef5a56: call state module for the organizaiton admin and transaction history table now has the filters

## 2.11.21

### Patch Changes

- 6e9b91e: showcase page change

## 2.11.20

### Patch Changes

- 5959733: adapt Call Stats to new call-stats API response (compute rates and durations client-side)

## 2.11.19

### Patch Changes

- c46a26c: hot fix rates calculations

## 2.11.18

### Patch Changes

- 59b4905: call stats module added

## 2.11.17

### Patch Changes

- ca5536c: developer feature added

## 2.11.16

### Patch Changes

- 0cc59e7: admin dashboard call by status in that added filters of workspace and organization

## 2.11.15

### Patch Changes

- e5a7840: scroll height issue fixed

## 2.11.14

### Patch Changes

- 24a76c7: status filters added : skip,rescheduled,aborted

## 2.11.13

### Patch Changes

- 3902af9: hot fix sidebar scrolling issue

## 2.11.12

### Patch Changes

- 6fc9291: sidebarchanges and validations

## 2.11.11

### Patch Changes

- 6bd1bc6: api tools module

## 2.11.10

### Patch Changes

- 66fed88: ui changed of email adding auto email cheaps

## 2.11.9

### Patch Changes

- 8801074: email prompt to and cc fields added

## 2.11.8

### Patch Changes

- 397d05f: feat assistant email prompt upload html file feature added

## 2.11.7

### Patch Changes

- e14f44d: final transcript show

## 2.11.6

### Patch Changes

- 093fa1b: fixed issue
- 476b24c: reprocess disabled on reevaluting

## 2.11.5

### Patch Changes

- 4af7707: hot fix scroll issue

## 2.11.4

### Patch Changes

- 6be2959: fix the issue of whatsapp create page

## 2.11.3

### Patch Changes

- 8054382: sort toggle button added for campaign contacts table and call history table

## 2.11.2

### Patch Changes

- 6ee64ff: Admin dashboard: add calls-by-status and campaigns-by-status stat strips; show stop reason on campaign Gantt card and tooltip.
- 9e71de2: short link
- ea53b32: moved billing reports from workspace level to organization level
- 0dcfb15: responsivness fixed of showcase page
- 4940fb6: module added of showcase public page
- 0c4d668: iframe copy button added
- 1ded1b7: alert dialog added before reprocess click
- cd29c59: theme changed to white by default
- e1aa81f: fixed the player

## 2.11.1

### Patch Changes

- 75456c2: single date with time filter added,whatsapp chats template ui added,fixed ringtone issue playing

## 2.11.0

### Minor Changes

- 046c7e4: Add workspace Billing Reports page that lists the weekly per-call reports from the new backend endpoint and lets users download each CSV on demand.

### Patch Changes

- 9e71de2: short link

## 2.10.4

### Patch Changes

- 52b206a: assistant unsaved changes show the alert

## 2.10.3

### Patch Changes

- bc0c8a4: redirecting issue fixed

## 2.10.2

### Patch Changes

- 5b90a6c: campaign play pause history ui done

## 2.10.1

### Patch Changes

- 6ee64ff: Admin dashboard: add calls-by-status and campaigns-by-status stat strips; show stop reason on campaign Gantt card and tooltip.

## 2.10.0

### Minor Changes

- 712f972: Add Abort action for pending contacts on the Campaign Details page. Users can now stop a specific number from being dialed via a per-row Abort button on the Pending tab. Aborted contacts move to a new Aborted tab and stats card.

### Patch Changes

- c632675: whatsapp assistant module added

## 2.9.9

### Patch Changes

- 3644c5f: campaign gann chart completed
- 93e0b1e: fixed routing organization for admin

## 2.9.8

### Patch Changes

- bf4e7d5: scroll issue fixed prompt

## 2.9.7

### Patch Changes

- c53ab5b: liquidjs validation added for the prompt removed variable regex

## 2.9.6

### Patch Changes

- e57f6fc: search input added to the campaigns

## 2.9.5

### Patch Changes

- e2d4439: changeset change

## 2.9.4

### Patch Changes

- 22c4a9c: Add route guards for missing workspace/org in localStorage with role-based recovery and cold-refresh protection across all user types

## 2.9.3

### Patch Changes

- c1edf89: fix: convert callInsightPlan to array to prevent duplicate field key collision and enable zod validation

## 2.9.2

### Patch Changes

- bc53767: fixed prompt variables validation for regex based errors

## 2.9.1

### Patch Changes

- cf4e6eb: Fix Reach Rate formula to use completed calls instead of long calls

  Reach Rate now correctly reflects the percentage of total contacts where the call was answered (`completed / total`), which is the standard outbound reach metric. The previous formula (`completedLongCalls / total`) has been moved conceptually to Engagement Rate, which measures quality of answered calls.

## 2.9.0

### Minor Changes

- 762929b: Redesign campaign stats with Key Metrics section

  - Add Reach Rate, Engagement Rate, Conversion Rate, and Overall Conversion rate cards below the campaign funnel strip, derived from the new `completedLongCalls` and `completedShortCalls` API fields
  - Fix misleading success rate that previously used all completed calls as denominator — now uses long calls only for accuracy
  - Update Completed card sub-label to show engaged/short call breakdown
  - Add arrow badge connectors between metric cards to communicate derivation flow
  - Add fixed-position info tooltips per metric card explaining each calculation

## 2.8.2

### Patch Changes

- 80c2d57: download invoice of payment transaction added into wallet

## 2.8.1

### Patch Changes

- d5afd55: fix payload for showcase page

## 2.8.0

### Minor Changes

- 4bf841c: shopify onboarding feature

## 2.7.0

### Minor Changes

- f6db8a7: version updated to 2.7.0

### Patch Changes

- 7d88bdd: paymentoptions added

## 2.6.0

### Minor Changes

- 48fdf82: version updated to 2.6

### Patch Changes

- 15e2424: module added of showcase public page
- 04f84a0: assistant creating optimized
- 804fc1b: org workspace page search input added

## 2.5.2

### Patch Changes

- 1afe1ef: show prompt when available for assistant

## 2.5.1

### Patch Changes

- ca4995b: fix the custom apps showing sites

## 2.5.0

### Minor Changes

- 2ad1d4e: C2P and update address template, UI improvements and more

### Patch Changes

- fab69cf: new variant of cod_to_prepared and address_verification added to the voice assistant templates
- 103520e: assistant create/update/get variables field renamed to inputfields=> api create/update assistant

## 2.4.0

### Minor Changes

- 9e993ac: assistant and tool migration and number pool

## 2.3.0

### Minor Changes

- 1a18cda: Added feature of number buy
- 7e6f426: number pool and tool migration

### Patch Changes

- bb56343: remove request log from ui
- e2100ac: remove whatsapp related code
- b14da73: improve workspace list page
- bbbd661: fix assistant page, workspace page and organization page design
- bea7f30: remove customization from organization
- f2ec560: remvoe webhook copy from campaign level
- e08cd00: files module name change to knowledgebase and connect it threw the tools

## 2.3.0

### Minor Changes

- 071edfe: assistant v2 migration

## 2.2.4

### Patch Changes

- 6ceea21: call pop added

## 2.2.3

### Patch Changes

- b3ae9e6: only owner can invite and delete user's

## 2.2.2

### Patch Changes

- e3fd14b: shopify integration

## 2.2.1

### Patch Changes

- 9034471: fixed changes

## 2.2.0

### Minor Changes

- 78a3ecd: Release:
  v2.1.0

  Date:
  18: Feb'26

### Patch Changes

- bba1571: fixed route api

## 2.1.0

### Minor Changes

- eea8623: Release:
  v2.1.0

  Date:
  18: Feb'26

## 2.0.3

### Patch Changes

- 39003ff: hot fix ui scroll and iframe scroll

## 2.0.2

### Patch Changes

- 688d259: success evalution filter boolean true false

## 2.0.1

### Patch Changes

- 556a439: user invitation fixed

## 2.0.0

### Major Changes

- 8bc3995: Release:
  v2.0.0

  Date:
  12 Feb'26

### Patch Changes

- 212730d: workspace new ui done
- f8ed627: organization workspace archive unarchive implementation done
- bdd607d: isAffiliated added for organization create and subscritpion
- 73ddb93: yup to zod use
- 8925a84: key terms removed for openAi
- c2d9715: transfer credit removed

## 1.9.30

### Patch Changes

- 4a40e31: minor
- 8925a84: key terms removed for openAi

## 1.9.29

### Patch Changes

- 4262be5: showing frontend and backend versions in sidebar
- 965ce46: inbound call qr code added forwarding call

## 1.9.28

### Patch Changes

- 3ac7afb: fixed timelaps overlaps logic

## 1.9.27

### Patch Changes

- 12f6eab: added sandbox permission scopes

## 1.9.25

### Patch Changes

- 0bafeaa: api changes call ended added
- bd788d7: completed contacts table ended call status add in api

## 1.9.24

### Patch Changes

- 4262be5: showing frontend and backend versions in sidebar
- 02af9f3: clear whatsapp chat message feature added

## 1.9.22

### Patch Changes

- 4262be5: showing frontend and backend versions in sidebar
- ae1e865: added cooldown period between campaign start, pause or resume

## 1.9.21

### Patch Changes

- cb76a6d: xyz
