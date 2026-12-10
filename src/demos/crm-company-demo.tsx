import { CrmCompany } from "@/components/pui/screens/crm-company/crm-company";

/** The screen at the docs preview's live size: 1440 × 900, the frame the original renders in. */
export function CrmCompanyDemo() {
  return (
    <div style={{ width: "min(1440px, 100%)", height: 900 }}>
      <CrmCompany />
    </div>
  );
}
