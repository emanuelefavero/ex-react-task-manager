import { memo, ViewTransition } from 'react';
import { Link } from 'react-router';
import { Checkbox } from '@/components/ui/Checkbox';
import { formatDate } from '@/lib/date';
import { getTaskDetailPath } from '@/router/paths';
import { TaskStatusBadge } from './TaskStatusBadge';
import './TaskRow.css';

/**
 * Memoized task row
 */
export const TaskRow = memo(
  ({ id, title, status, createdAt, checked, onToggle }) =>
    title && (
      <tr className='task-row'>
        <td>
          <Checkbox
            checked={checked}
            onCheckedChange={() => onToggle(id)}
            aria-label={`Select task ${title}`}
          />
        </td>

        {/* title */}
        <td>
          <ViewTransition
            name={`task-title-${id}`}
            default='none'
            share='task-title'
          >
            <Link className='link' to={getTaskDetailPath(id)}>
              {title}
            </Link>
          </ViewTransition>
        </td>

        {/* status */}
        <td>
          <ViewTransition
            name={`task-status-${id}`}
            default='none'
            share='auto'
          >
            <TaskStatusBadge status={status} />
          </ViewTransition>
        </td>

        {/* createdAt */}
        <td>{formatDate(createdAt)}</td>
      </tr>
    ),
);
