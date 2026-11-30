import { Button } from '@/components/ui/Button';
import { TaskRow } from './TaskRow';
import './TaskTable.css';
import { ListSortAscending, ListSortDescending } from 'lucide-react';

const SORTABLE_COLUMNS = [
  { key: 'title', label: 'Task' },
  { key: 'status', label: 'Status' },
  { key: 'createdAt', label: 'Created At' },
];

export const TaskTable = ({
  tasks,
  sortBy,
  sortOrder,
  onSort,
  selectedTaskIds,
  onToggle,
}) =>
  tasks?.length > 0 && (
    <table className='task-table'>
      <thead>
        {/* Column headers */}
        <tr>
          <th scope='col'>
            <span className='sr-only'>Selection</span>
          </th>
          {SORTABLE_COLUMNS.map(({ key, label }) => {
            // Determine if this column is currently sorted and its sort direction
            const isActive = sortBy === key;
            const direction = sortOrder === 1 ? 'ascending' : 'descending';
            const SortIcon =
              sortOrder === 1 ? ListSortAscending : ListSortDescending;

            return (
              <th
                key={key}
                scope='col'
                aria-sort={isActive ? direction : undefined}
              >
                <Button
                  variant={Button.variant.ghost}
                  className='task-sort-button'
                  onClick={() => onSort(key)}
                >
                  {label}
                  <SortIcon
                    size={15}
                    aria-hidden='true'
                    className='sort-icon'
                  />
                </Button>
              </th>
            );
          })}
        </tr>
      </thead>

      {/* Task rows */}
      <tbody>
        {tasks.map(task => (
          <TaskRow
            key={task.id}
            id={task.id}
            title={task.title}
            status={task.status}
            createdAt={task.createdAt}
            checked={selectedTaskIds.includes(task.id)}
            onToggle={onToggle}
          />
        ))}
      </tbody>
    </table>
  );
