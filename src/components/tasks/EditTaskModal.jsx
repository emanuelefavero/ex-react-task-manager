import { useMemo, useRef, useState } from 'react';
import { Modal } from '@/components/shared/Modal';
import { PendingButtonContent } from '@/components/shared/PendingButtonContent';
import { Button } from '@/components/ui/Button';
import { FieldMessage } from '@/components/ui/FieldMessage';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';
import { DEFAULT_STATUS, STATUS_OPTIONS } from '@/data/tasks';
import { taskTitleSchema, validate } from '@/lib/validation';
import './EditTaskModal.css';

/**
 * Modal component for editing a task
 */
export const EditTaskModal = ({ show, onClose, task, onSave, isSaving }) => {
  const [formData, setFormData] = useState(() => ({
    title: task.title,
    description: task.description ?? '',
    status: task.status ?? DEFAULT_STATUS,
  }));
  const [showErrors, setShowErrors] = useState(false);
  const editFormRef = useRef(null);

  // Validate the title field and get error message if any (memoized)
  const titleResult = useMemo(
    () => validate(taskTitleSchema, formData.title),
    [formData.title],
  );
  const titleValidationError = titleResult.success ? '' : titleResult.error;

  const handleChange = e => {
    const { name, value } = e.currentTarget;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (isSaving) return;

    if (!titleResult.success) {
      setShowErrors(true);
      return;
    }

    // Call onSave with the updated task data (title comes from validated result to keep it trimmed)
    onSave({ id: task.id, ...formData, title: titleResult.data });
  };

  // Submit the form programmatically when the confirm button is clicked
  const handleConfirm = () => editFormRef.current?.requestSubmit();

  // Render the edit task form
  const editTaskForm = (
    <form className='edit-task-form' ref={editFormRef} onSubmit={handleSubmit}>
      {/* Title */}
      <div>
        <Label htmlFor='edit-title'>Title</Label>
        <Input
          id='edit-title'
          name='title'
          placeholder='Title'
          value={formData.title}
          onChange={handleChange}
          onBlur={() => setShowErrors(true)}
          aria-invalid={showErrors && !!titleValidationError}
          aria-describedby='edit-title-error'
        />

        {/* Title validation error message */}
        <FieldMessage
          id='edit-title-error'
          variant={FieldMessage.variant.danger}
        >
          {showErrors && titleValidationError}
        </FieldMessage>
      </div>

      {/* Description */}
      <div>
        <Label htmlFor='edit-description'>Description</Label>
        <Textarea
          id='edit-description'
          name='description'
          placeholder='Description'
          rows={3}
          value={formData.description}
          onChange={handleChange}
        />
      </div>

      {/* Status */}
      <div>
        <Label htmlFor='edit-status'>Status</Label>
        <Select
          id='edit-status'
          name='status'
          value={formData.status}
          onChange={handleChange}
        >
          {STATUS_OPTIONS.map(status => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </Select>
      </div>
    </form>
  );

  return (
    <Modal
      title={`Edit Task "${task.title}"`}
      content={editTaskForm} // Pass the edit task form as the modal content
      show={show}
      onClose={onClose}
      onConfirm={handleConfirm}
      confirmText={
        <PendingButtonContent pending={isSaving}>Save</PendingButtonContent>
      }
      confirmDisabled={isSaving || !titleResult.success}
      confirmVariant={Button.variant.primary}
    />
  );
};
