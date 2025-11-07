export const defaultNote = {
  content: '',
};

export const validateNote = (note) => {
  const errors = {};
  if (!note.content.trim()) {
    errors.content = 'Note cannot be empty';
  } else if (note.content.length > 60) {
    errors.content = 'Note is too long (max 60 characters)';
  }
  return errors;
};
