import { Spinner } from '@/components/ui/Spinner';
import './PendingButtonContent.css';

/**
 * Renders button content with an optional loading spinner via `pending` prop
 * @example
 * <PendingButtonContent pending={true}>Save</PendingButtonContent>
 */
export const PendingButtonContent = ({
  pending,
  spinnerSize = '1em',
  children,
}) => (
  <span className='pending-button-content' data-pending={pending || undefined}>
    <span>{children}</span>

    {/* Spinner (visible only when pending) */}
    {pending && <Spinner inline size={spinnerSize} aria-hidden='true' />}
  </span>
);
