import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/pui/tabs/tabs";
import styles from "./tabs-demo.module.css";

const VIEWS = [
  { value: "overview", label: "Overview", caption: "A calm summary of this workspace and its current health." },
  { value: "activity", label: "Activity", caption: "Emma reviewed the latest changes a few minutes ago." },
  { value: "settings", label: "Settings", caption: "Choose who can publish and receive notifications." },
];

/** The uiarc.dev preview: three workspace views; the highlight glides between tabs and each caption slides in the way it moved. */
export function TabsDemo() {
  return (
    <div className={styles.preview}>
      <Tabs defaultValue="overview" className={styles.tabs}>
        <TabsList aria-label="Workspace views">
          {VIEWS.map((view) => (
            <TabsTrigger key={view.value} value={view.value}>
              {view.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {VIEWS.map((view) => (
          <TabsContent key={view.value} value={view.value}>
            <p className={styles.caption}>{view.caption}</p>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
