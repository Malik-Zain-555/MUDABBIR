import { useState } from "react";
import PageShell from "../components/ui/PageShell";
import PageHero from "../components/ui/PageHero";
import FilterPills from "../components/ui/FilterPills";
import { NotFoundState } from "../components/ui/StatusMessage";
import Overview from "../components/admin/Overview";
import Applications from "../components/admin/Applications";
import UserList from "../components/admin/UserList";
import History from "../components/admin/History";
import { getAuth } from "../data/authApi";
import { adminText as t } from "../data/adminData";

const SECTIONS = { overview: Overview, applications: Applications, users: UserList, history: History };

// /admin: "not found" for anyone but an admin. This only hides the page; every
// request is checked by the server, which is what keeps the data closed.
export default function AdminPage() {
  const [auth] = useState(getAuth);
  const [denied, setDenied] = useState(auth?.user.role !== "ADMIN");
  const [tab, setTab] = useState("overview");
  const Section = SECTIONS[tab];

  if (denied) {
    return (
      <PageShell>
        <NotFoundState title={t.notFoundTitle} body={t.notFoundBody} backHref="/" backLabel={t.home} />
      </PageShell>
    );
  }

  return (
    <PageShell>
      <PageHero eyebrow={t.eyebrow} title={t.title} intro={t.intro} compact />
      <div className="mx-auto max-w-5xl px-4 py-8">
        <FilterPills label={t.tabsLabel} layoutId="admin-tab" options={t.tabs} value={tab} onChange={setTab} />
        <div className="mt-6">
          <Section key={tab} token={auth.token} onDenied={() => setDenied(true)} />
        </div>
      </div>
    </PageShell>
  );
}
