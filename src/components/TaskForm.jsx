import { useState } from 'react';

import {
  required,
  minLength5
} from '../helpers/validators';

function TaskForm({ addTask }) {

  const [text, setText] = useState('');

  function handleSubmit(e) {
    e.preventDefault();

    const requiredError = required(text);

    if (requiredError) {

      alert(requiredError);
      return;
    }

    const minLengthError = minLength5(text);

    if (minLengthError) {

      alert(minLengthError);
      return;
    }

    addTask(text);
    setText('');
  }

  return (

    <form
      onSubmit={handleSubmit}
      className='d-flex gap-2 mb-4'
    >

      <input
        type='text'
        className='form-control'
        placeholder='New task...'
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button className='btn btn-success'>
        Add
      </button>
    </form>
  );
}
export default TaskForm;