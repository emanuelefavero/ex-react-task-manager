import { useEffect, useReducer } from 'react';
import {
  addTask as apiAddTask,
  deleteTask as apiDeleteTask,
  updateTask as apiUpdateTask,
  fetchTasks,
} from '@/lib/api';
import {
  ACTIONS,
  INITIAL_TASKS,
  STEPS,
  tasksReducer,
} from '@/store/tasksReducer';

const checkTasksLoaded = tasks => {
  if (tasks.step !== STEPS.SUCCESS)
    throw new Error('Load the tasks before performing this action');
};

const checkTaskAlreadyExists = (tasks, title, excludedId) => {
  const normalizedTitle = title.trim().toLowerCase();

  const exists = tasks.data.some(
    task =>
      task.id !== excludedId && // Do not check the task we are modifying
      task.title.trim().toLowerCase() === normalizedTitle,
  );
  if (exists) throw new Error(`Task with title "${title}" already exists`);
};

/**
 * Synchronizes the local task state with the backend API and provides actions to manipulate tasks
 */
export const useTasks = () => {
  const [tasks, dispatch] = useReducer(tasksReducer, INITIAL_TASKS);

  useEffect(() => {
    let ignore = false;

    const loadTasks = async () => {
      try {
        dispatch({ type: ACTIONS.LOADING });
        const data = await fetchTasks();

        if (ignore) return; // Skip updating state if component is unmounted

        console.log('Tasks: ', data);
        dispatch({ type: ACTIONS.LOAD_TASKS, payload: data });
      } catch (error) {
        if (ignore) return;

        dispatch({
          type: ACTIONS.ERROR,
          payload: error?.message ?? 'Error fetching tasks',
        });
      }
    };

    loadTasks();

    return () => {
      ignore = true;
    };
  }, []);

  const addTask = async newTask => {
    checkTasksLoaded(tasks);
    checkTaskAlreadyExists(tasks, newTask.title);

    const response = await apiAddTask(newTask);

    if (!response.success)
      throw new Error(response.message ?? 'Error while adding task');

    // API returns the newly added task (with ID) in response.task, so we can directly add it to the state
    dispatch({ type: ACTIONS.ADD_TASK, payload: response.task });
  };

  const removeTask = async id => {
    checkTasksLoaded(tasks);

    const response = await apiDeleteTask(id);

    if (!response.success)
      throw new Error(response.message ?? `Error while deleting task ${id}`);

    dispatch({ type: ACTIONS.REMOVE_TASK, payload: id });
  };

  const updateTask = async updatedTask => {
    checkTasksLoaded(tasks);

    const { id, title } = updatedTask;
    checkTaskAlreadyExists(tasks, title, id);

    const response = await apiUpdateTask(id, updatedTask);

    if (!response.success)
      throw new Error(response.message ?? `Error while updating task ${id}`);

    dispatch({ type: ACTIONS.UPDATE_TASK, payload: response.task });
  };

  const removeMultipleTasks = async taskIds => {
    checkTasksLoaded(tasks);

    // .allSettled ensures we get all results, even if some deletions fail. It's needed to accurately track which deletions succeeded and which failed
    const results = await Promise.allSettled(
      taskIds.map(id => apiDeleteTask(id)),
    );

    const deletedIds = [];
    const failedIds = [];

    // Get the IDs of successfully deleted and failed tasks from the results
    results.forEach((result, index) => {
      const id = taskIds[index];

      // TIP: We only check for fulfilled as we already throw on response.ok, which catches 4xx and 5xx API errors
      if (result.status === 'fulfilled') deletedIds.push(id);
      else failedIds.push(id);
    });

    // Remove successfully deleted tasks from the state
    if (deletedIds.length > 0) {
      dispatch({ type: ACTIONS.REMOVE_MULTIPLE_TASKS, payload: deletedIds });
    }

    // If there are failed deletions, throw an error and pass the failedIds along with it so the caller knows which tasks were not deleted
    if (failedIds.length > 0)
      throw Object.assign(
        new Error(`Failed to delete tasks: ${failedIds.join(', ')}`),
        { failedIds },
      );
  };

  return { tasks, addTask, removeTask, updateTask, removeMultipleTasks };
};
