import { useContext } from 'react';
import { LanguageContext } from '@/context/LanguageContext';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { MoreVertIcon } from '@/components/icons';
import Button from './Button';
import Typography from './Typography';

/**
 `items`: [{ label, onClick, isDestructive, disabled, title }]; the menu closes after an item is picked.
 */
const ActionMenu = ({ items }) => {
  const { t } = useContext(LanguageContext);

  return (
    // modal={false}: an item can open a dialog (Edit / Delete) without the menu blocking the page
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button
          icon={<MoreVertIcon />}
          variant="outline"
          color="cancel"
          aria-label={t('moreActions')}
          className="size-8 gap-0 border-transparent bg-transparent p-0 text-muted-foreground"
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        sideOffset={-6}
        className="w-[160px] rounded-[8px] p-0 py-1 shadow-[0_0_12px_0] shadow-foreground/15 ring-0"
      >
        {items.map((item) => (
          <DropdownMenuItem
            key={item.label}
            variant={item.isDestructive && !item.disabled ? 'destructive' : 'default'}
            disabled={item.disabled}
            title={item.title}
            onSelect={item.onClick}
            className="h-9 rounded-none px-4 py-0 text-foreground focus:bg-secondary focus:text-foreground data-disabled:text-disabled data-disabled:opacity-100 data-[variant=destructive]:focus:bg-secondary"
          >
            <Typography variant="body" as="span">
              {item.label}
            </Typography>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default ActionMenu;
