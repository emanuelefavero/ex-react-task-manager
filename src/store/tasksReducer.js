export const STEPS = Object.freeze({
  IDLE: 'idle',
  LOADING: 'loading',
  ERROR: 'error',
  SUCCESS: 'success',
});

export const ACTIONS = Object.freeze({
  LOADING: 'LOADING',
  ERROR: 'ERROR',
  LOAD_TASKS: 'LOAD_TASKS',
  ADD_TASK: 'ADD_TASK',
  REMOVE_TASK: 'REMOVE_TASK',
  UPDATE_TASK: 'UPDATE_TASK',
  REMOVE_MULTIPLE_TASKS: 'REMOVE_MULTIPLE_TASKS',
});

const createState = Object.freeze({
  idle: () => ({ step: STEPS.IDLE }),
  loading: () => ({ step: STEPS.LOADING }),
  success: data => ({ step: STEPS.SUCCESS, data }),
  error: error => ({ step: STEPS.ERROR, error }),
});

export const INITIAL_TASKS = Object.freeze(createState.idle());

/**
 * @typedef {Object} Task
 * @property {number} id
 * @property {string} title
 * @property {string} description
 * @property {'To do' | 'Doing' | 'Done'} status
 * @property {string} createdAt
 */

/**
 * @typedef {
 *   | { step: 'idle' }
 *   | { step: 'loading' }
 *   | { step: 'error', error: string }
 *   | { step: 'success', data: Task[] }
 * } TasksState
 */

/**
 * @typedef {
 * | { type: 'LOADING' }
 * | { type: 'ERROR', error: string }
 * | { type: 'LOAD_TASKS', tasks: Task[] }
 * | { type: 'ADD_TASK', task: Task }
 * | { type: 'REMOVE_TASK', id: number }
 * | { type: 'UPDATE_TASK', task: Task }
 * | { type: 'REMOVE_MULTIPLE_TASKS', deletedIds: number[] }
 * } TasksAction
 */

/**
 * Reducer function to manage tasks state.
 * NOTE: The data is available when step is 'success'
 *
 * @param {TasksState} state
 * @param {TasksAction} action
 * @returns {TasksState}
 */
export const tasksReducer = (state, action) => {
  switch (action.type) {
    case ACTIONS.LOADING:
      return createState.loading();

    case ACTIONS.ERROR:
      return createState.error(action.error);

    case ACTIONS.LOAD_TASKS:
      return createState.success(action.tasks);

    case ACTIONS.ADD_TASK:
      return createState.success([...state.data, action.task]);

    case ACTIONS.REMOVE_TASK:
      return createState.success(
        state.data.filter(task => task.id !== action.id),
      );

    case ACTIONS.UPDATE_TASK:
      return createState.success(
        state.data.map(task =>
          task.id === action.task.id ? action.task : task,
        ),
      );

    case ACTIONS.REMOVE_MULTIPLE_TASKS:
      return createState.success(
        state.data.filter(task => !action.deletedIds.includes(task.id)),
      );

    default:
      return state;
  }
};
