import { useState, ViewTransition } from 'react';
import { useNavigate, useParams } from 'react-router';
import { toast } from 'sonner';
import { Modal } from '@/components/shared/Modal';
import { PendingButtonContent } from '@/components/shared/PendingButtonContent';
import { EditTaskModal } from '@/components/tasks/EditTaskModal';
import { TaskStatusBadge } from '@/components/tasks/TaskStatusBadge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Spinner } from '@/components/ui/Spinner';
import { useGlobalContext } from '@/context/GlobalContext';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { formatDate } from '@/lib/date';
import { PATHS } from '@/router/paths';
import { STEPS } from '@/store/tasksReducer';
import './TaskDetail.css';

/**
 * Page component for displaying and managing the details of a single task
 */
export const TaskDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { tasks, removeTask, updateTask } = useGlobalContext();
  const task = tasks.data?.find(t => t.id === Number(id)); // Get single task
  useDocumentTitle(task?.title);
  const [showEditModal, setShowEditModal] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  switch (tasks.step) {
    case STEPS.IDLE:
    case STEPS.LOADING:
      return <Spinner aria-label='Loading task' />;

    case STEPS.ERROR:
      return <p role='alert'>{tasks.error}</p>;

    case STEPS.SUCCESS:
      if (!task) return <h1>Task not found</h1>;

      // Handle task update
      const handleUpdateTask = async updatedTask => {
        setIsSaving(true);

        try {
          await updateTask(updatedTask);
        } catch (error) {
          toast.error(`Could not update "${updatedTask.title}"`, {
            description: error?.message,
          });
          return;
        } finally {
          setIsSaving(false);
        }

        toast.success(`Task "${updatedTask.title}" updated successfully`);
        setShowEditModal(false);
      };

      // Handle task deletion
      const handleRemoveTask = async () => {
        setIsDeleting(true);

        try {
          await removeTask(task.id);
        } catch (error) {
          toast.error(`Could not delete "${task.title}"`, {
            description: error?.message,
          });
          return;
        } finally {
          setIsDeleting(false);
        }

        toast.success('Task deleted successfully', {
          description: `"${task.title}"`,
        });
        navigate(PATHS.HOME);
      };

      return (
        <ViewTransition name='task-page-card' default='none' share='auto'>
          <Card as='article' className='task-detail'>
            <Card.Header>
              {/* Title */}
              <h1>
                <ViewTransition
                  name={`task-title-${task.id}`}
                  default='none'
                  share='task-title'
                >
                  <span>{task.title}</span>
                </ViewTransition>
              </h1>

              {/* Status */}
              <ViewTransition
                name={`task-status-${task.id}`}
                default='none'
                share='auto'
              >
                <TaskStatusBadge status={task.status} />
              </ViewTransition>
            </Card.Header>

            <Card.Content>
              {/* Description */}
              {task.description && <p>{task.description}</p>}

            {/* Created At */}
            <p className='task-date'>
              <span>Created at</span>
              <time dateTime={task.createdAt}>
                {formatDate(task.createdAt)}
              </time>
            </p>

              {/* Task Actions */}
              <div className='task-actions'>
                {/* Edit Task Button and EditTaskModal */}
                <Button
                  variant={Button.variant.primary}
                  onClick={() => setShowEditModal(true)}
                  disabled={isSaving}
                >
                  Edit Task
                </Button>

                {showEditModal && (
                  <EditTaskModal
                    show={showEditModal}
                    onClose={() => setShowEditModal(false)}
                    task={task}
                    onSave={handleUpdateTask}
                    isSaving={isSaving}
                  />
                )}

                {/* Delete Task Button and Modal */}
                <Button
                  variant={Button.variant.danger}
                  onClick={() => setShowModal(true)}
                >
                  Delete Task
                </Button>

                <Modal
                  title={`Delete "${task.title}"?`}
                  content={<p>Are you sure you want to delete the task?</p>}
                  show={showModal}
                  onClose={() => setShowModal(false)}
                  onConfirm={handleRemoveTask}
                  confirmText={
                    <PendingButtonContent pending={isDeleting}>
                      Delete task
                    </PendingButtonContent>
                  }
                  confirmDisabled={isDeleting}
                />
              </div>
            </Card.Content>
          </Card>
        </ViewTransition>
      );

    default:
      return null;
  }
};
