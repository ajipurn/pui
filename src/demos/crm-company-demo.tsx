import { useState } from "react";
import { CrmCompany } from "@/components/pui/screens/crm-company/crm-company";
import { ACTIVITY, BREADCRUMBS, COMPANY, ME, NAV, PEOPLE, WORKSPACES } from "./data/crm-company";

/** In the gallery every action moves the hash, so a click shows where an app would go without leaving the page. */
const go = (href: string) => () => {
  window.location.hash = href;
};

/** The screen at the docs preview's live size: 1440 × 900, the frame the original renders in. */
export function CrmCompanyDemo() {
  const [workspace, setWorkspace] = useState(WORKSPACES[0].id);
  return (
    <div style={{ width: "min(1440px, 100%)", height: 900 }}>
      <CrmCompany
        company={COMPANY}
        people={PEOPLE}
        me={ME}
        activity={ACTIVITY}
        breadcrumbs={BREADCRUMBS}
        nav={NAV}
        workspaces={WORKSPACES}
        workspace={workspace}
        onWorkspaceChange={setWorkspace}
        onCreateWorkspace={go("new-workspace")}
        onWorkspaceSettings={go("settings/workspace")}
        onProfile={go("account")}
        onSignOut={go("sign-out")}
      />
    </div>
  );
}
