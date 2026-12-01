// pages.js
// The pages in the left navigation, in display order. `id` is what App.jsx
// stores in its `page` state; `label` is the text shown in the sidebar and as
// the page title; `description` is the line under the title in the top bar.
// To add or rename a page, change it here.
export const PAGES = [
  {
    id: "ward",
    label: "Ward",
    description: "Eight case studies, chosen on purpose. Press play to watch the ward change hour by hour.",
  },
  {
    id: "review",
    label: "Patient Review",
    description: "Risk by prediction window, the reasons behind it, and the risk trend for one patient.",
  },
  {
    id: "alerts",
    label: "Alerts",
    description: "Patients alerting at the current replay hour, most serious first.",
  },
  {
    id: "track",
    label: "Track Record",
    // 5,972 = TEST_SET.patients in TrackRecordPage.jsx
    description: "How the models did on 5,972 past ICU patients who stayed at least 25 hours. The models never saw them while learning.",
  },
  {
    id: "safety",
    label: "Data and safety",
    description: "What the screens show, where it comes from, and what it can't tell you.",
  },
];
