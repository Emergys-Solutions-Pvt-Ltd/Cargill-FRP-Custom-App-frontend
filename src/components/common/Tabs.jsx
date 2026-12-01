import { Tabs as ShadcnTabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import Typography from './Typography';

/**
 * Bordered card with a grey tab bar on top (active tab green with a green underline) and the active tab's content below.
 * `tabs`: [{ value, label, content }]; `label` is translated text. Opens on `defaultValue` (default: the first tab).
 * A tab's content is only rendered while that tab is open.
 */
const Tabs = ({ tabs, defaultValue, className }) => (
  <ShadcnTabs
    defaultValue={defaultValue ?? tabs[0].value}
    className={cn('gap-0 overflow-hidden rounded-[12px] border border-border bg-card', className)}
  >
    {/* 49px bar (Figma); the group-data class replaces shadcn's fixed 32px height */}
    <TabsList
      variant="line"
      className="w-full justify-start gap-0 rounded-none border-b border-border bg-muted p-0 px-2 group-data-horizontal/tabs:h-[49px]"
    >
      {tabs.map((tab) => (
        // Keyboard focus shows as a light background instead of shadcn's green outline box
        <TabsTrigger
          key={tab.value}
          value={tab.value}
          className="h-full flex-none rounded-none px-6 py-0 text-muted-foreground after:bg-primary group-data-horizontal/tabs:after:bottom-0 hover:text-foreground focus-visible:border-transparent focus-visible:bg-secondary focus-visible:ring-0 focus-visible:outline-none data-active:text-primary data-active:hover:text-primary"
        >
          <Typography variant="labelControl" as="span">
            {tab.label}
          </Typography>
        </TabsTrigger>
      ))}
    </TabsList>
    {tabs.map((tab) => (
      <TabsContent key={tab.value} value={tab.value} className="p-4">
        {tab.content}
      </TabsContent>
    ))}
  </ShadcnTabs>
);

export default Tabs;
