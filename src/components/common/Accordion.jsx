import {
  Accordion as ShadcnAccordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { cn } from '@/lib/utils';
import Typography from './Typography';

const ITEM_VALUE = 'accordion-item';

/** Collapsible card: header shows `icon` and `label`; `children` is shown when open (animated). */
const Accordion = ({ label, icon, children, className }) => (
  <ShadcnAccordion type="single" collapsible className={cn('w-full', className)}>
    <AccordionItem value={ITEM_VALUE} className="rounded-[12px] border border-border bg-card last:border-b">
      <AccordionTrigger className="h-15 items-center gap-6 p-4 hover:no-underline **:data-[slot=accordion-trigger-icon]:size-5 **:data-[slot=accordion-trigger-icon]:text-heading">
        <span className="flex items-center gap-3">
          <span className="flex size-[30px] shrink-0 items-center justify-center rounded-[4px] border-[0.8px] border-border bg-accordion-icon px-2.5 text-brand-dark [&>svg]:size-[17px] [&>svg]:shrink-0">
            {icon}
          </span>
          <Typography variant="sectionHeading" as="span">
            {label}
          </Typography>
        </span>
      </AccordionTrigger>
      <AccordionContent className="px-4 pb-4">{children}</AccordionContent>
    </AccordionItem>
  </ShadcnAccordion>
);

export default Accordion;
