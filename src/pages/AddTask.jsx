import { useMemo, useRef, useState, ViewTransition } from 'react';
import { toast } from 'sonner';
import { PendingButtonContent } from '@/components/shared/PendingButtonContent';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { FieldMessage } from '@/components/ui/FieldMessage';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';
import { useGlobalContext } from '@/context/GlobalContext';
import { DEFAULT_STATUS, STATUS_OPTIONS } from '@/data/tasks';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { taskTitleSchema, validate } from '@/lib/validation';
import './AddTask.css';

const PAGE_TITLE = 'Add Task';

/**
 * Page component for adding a new task
 */
export const AddTask = () => {
  useDocumentTitle(PAGE_TITLE);
  const { addTask } = useGlobalContext();
  const [title, setTitle] = useState('');
  const [showErrors, setShowErrors] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const descriptionRef = useRef(null);
  const statusRef = useRef(null);

  // Validate the title field and get error message if any (memoized)
  const titleResult = useMemo(() => validate(taskTitleSchema, title), [title]);
  const titleValidationError = titleResult.error ?? '';

  // Handle form submission for adding a new task
  const handleSubmit = async e => {
    e.preventDefault();
    if (isSubmitting) return;

    if (!titleResult.success) return setShowErrors(true);

    const task = {
      title: titleResult.data, // Use the validated and trimmed title
      description: descriptionRef.current.value,
      status: statusRef.current.value,
    };

    // Store form ref before await, as currentTarget becomes null in async calls
    const form = e.currentTarget;

    setIsSubmitting(true);

    try {
      await addTask(task);
    } catch (error) {
      toast.error(`Error while adding task "${task.title}"`, {
        description: error?.message,
      });
      return;
    } finally {
      setIsSubmitting(false);
    }

    toast.success('Task added successfully', {
      description: `"${task.title}"`,
    });

    // Reset form
    form.reset();
    setTitle('');
    setShowErrors(false);
  };

  return (
    <ViewTransition name='task-page-card' default='none' share='auto'>
      <Card
        as='form'
        onSubmit={handleSubmit}
        className='add-task-form'
        aria-labelledby='add-task-heading'
      >
        <Card.Header>
          <h1 id='add-task-heading'>{PAGE_TITLE}</h1>
        </Card.Header>

        <Card.Content>
          {/* Title */}
          <div>
            <Label htmlFor='title'>Title</Label>
            <Input
              placeholder='Title'
              id='title'
              value={title}
              onChange={e => setTitle(e.target.value)}
              onBlur={() => setShowErrors(true)}
              aria-invalid={showErrors && !!titleValidationError}
              aria-describedby='title-error'
            />

            {/* Title Error Message */}
            <FieldMessage
              id='title-error'
              variant={FieldMessage.variant.danger}
            >
              {showErrors && titleValidationError}
            </FieldMessage>
          </div>

          {/* Description */}
          <div>
            <Label htmlFor='description'>Description</Label>
            <Textarea
              ref={descriptionRef}
              placeholder='Description'
              id='description'
              rows={4}
            />
          </div>

          {/* Status */}
          <div>
            <Label htmlFor='status'>Status</Label>
            <Select ref={statusRef} id='status' defaultValue={DEFAULT_STATUS}>
              {STATUS_OPTIONS.map(status => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </Select>
          </div>

          {/* Form Actions */}
          <div className='form-actions'>
            <Button
              type='submit'
              disabled={isSubmitting || !titleResult.success}
            >
              <PendingButtonContent pending={isSubmitting}>
                Add Task
              </PendingButtonContent>
            </Button>
          </div>
        </Card.Content>
      </Card>
    </ViewTransition>
  );
};
