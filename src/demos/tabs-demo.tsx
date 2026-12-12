import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/pui/tabs/tabs";
import { Textarea } from "@/components/pui/textarea/textarea";
import s from "./control-demo.module.css";

export function TabsDemo() {
  return (
    <div className={`${s.stack} ${s.surface}`}>
      <Tabs defaultValue="draft">
        <TabsList aria-label="Release">
          <TabsTrigger value="draft">Draft</TabsTrigger>
          <TabsTrigger value="checks" disabled>Checks</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>
        <TabsContent value="draft" forceMount>
          <Textarea label="Draft notes" placeholder="What changed?" rows={3} />
        </TabsContent>
        <TabsContent value="history">No previous releases.</TabsContent>
      </Tabs>
    </div>
  );
}
