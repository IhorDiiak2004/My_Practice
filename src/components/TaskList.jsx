function TaskList({
  tasks,
  completeTask,
  deleteTask
}) {

  return (

    <div>
      <h3 className='mb-3'>
        Task List
      </h3>

      {
        tasks.length === 0 &&
        <p className='text-muted'>
          No active tasks
        </p>
      }

      {
        tasks.map((task, index) => (

          <div
            key={index}
            className='card mb-3 border-0 shadow-sm'
          >

            <div className='card-body d-flex justify-content-between align-items-center'>
              <span>{task}</span>
              <div className='d-flex gap-2'>

                <button
                  className='btn btn-primary btn-sm'
                  onClick={() => completeTask(index)}
                >
                  Complete
                </button>

                <button
                  className='btn btn-danger btn-sm'
                  onClick={() => deleteTask(index)}
                >
                  Delete
                </button>

              </div>
            </div>
          </div>
        ))
      }
    </div>
  );
}
export default TaskList;
