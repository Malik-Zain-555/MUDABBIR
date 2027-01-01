import { Ban, Clock, GraduationCap, Users } from "lucide-react";
import Loadable from "./Loadable";
import { useAdminData } from "./useAdminData";
import { surfaceCard } from "../ui/classes";
import { adminText as t, getOverview } from "../../data/adminData";

const ICONS = { pendingApplications: Clock, scholars: GraduationCap, learners: Users, blocked: Ban };

export default function Overview({ token, onDenied }) {
  const resource = useAdminData(() => getOverview(token), token, onDenied);
  return (
    <Loadable {...resource}>
      {(counts) => (
        <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {Object.entries(t.stats).map(([key, label]) => {
            const Icon = ICONS[key];
            return (
              <li key={key} className={surfaceCard}>
                <Icon className="h-6 w-6 text-emerald-rich" aria-hidden="true" />
                <p className="mt-3 text-3xl font-extrabold text-emerald-deep">{counts[key]}</p>
                <p className="text-sm text-ink/65">{label}</p>
              </li>
            );
          })}
        </ul>
      )}
    </Loadable>
  );
}
