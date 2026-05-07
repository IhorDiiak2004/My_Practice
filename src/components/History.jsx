function History({ history }) {

  return (

    <div className='mt-4'>
      <h3 className='mb-3'>
        Tasks History
      </h3>

      {
        history.length === 0 &&
        <p className='text-muted'>
          History is empty
        </p>
      }

      {
        history.map((task, index) => {

          const isCompleted = task.startsWith('Completed');
          const isDeleted = task.startsWith('Deleted');

          return (

            <div
              key={index}
              className={
                isCompleted
                  ? 'alert alert-success'
                  : isDeleted
                    ? 'alert alert-danger'
                    : 'alert alert-secondary'
              }
            >
              {
                isCompleted && '✅ '
              }

              {
                isDeleted && '❌ '
              }

              {task}

            </div>
          );
        })
      }

    </div>
  );
}

export default History;