export const required = (value) => {

  return value ? undefined : 'Required';
};

export const minLength = (min) => {

  return (value) => {

    if (!value) return 'Required';

    return value.length >= min
      ? undefined
      : `Minimum length is ${min} symbols`;
  };
};
export const minLength5 = minLength(5);