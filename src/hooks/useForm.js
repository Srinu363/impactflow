import { useState, useCallback, useEffect } from 'react';

/**
 * useForm - simple form state hook
 *
 * initialValues: object of initial form values
 * onSubmit: async function(values) => void
 * validate: (values) => errorsObject  // optional
 */
export function useForm(initialValues = {}, onSubmit = async () => {}, validate) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // keep values in sync if initialValues changes externally
  useEffect(() => {
    setValues(initialValues);
  }, [initialValues]);

  // handleChange supports:
  // - native event: handleChange(e)
  // - programmatic: handleChange(name, value)
  const handleChange = useCallback((eOrName, maybeValue) => {
    if (eOrName && typeof eOrName === 'object' && eOrName.target) {
      const { name, value, type, checked, files } = eOrName.target;
      const nextValue =
        type === 'checkbox' ? checked : files ? files : value;
      setValues((prev) => ({ ...prev, [name]: nextValue }));
    } else if (typeof eOrName === 'string') {
      // (name, value)
      setValues((prev) => ({ ...prev, [eOrName]: maybeValue }));
    }
  }, []);

  const handleBlur = useCallback((e) => {
    if (e && e.target && e.target.name) {
      const name = e.target.name;
      setTouched((prev) => ({ ...prev, [name]: true }));
    }
  }, []);

  const handleSubmit = useCallback(
    async (e) => {
      if (e && typeof e.preventDefault === 'function') e.preventDefault();

      // run validation (if provided)
      const newErrors = typeof validate === 'function' ? validate(values) || {} : {};
      setErrors(newErrors);

      if (Object.keys(newErrors).length === 0) {
        setIsSubmitting(true);
        try {
          await onSubmit(values);
        } finally {
          setIsSubmitting(false);
        }
      }
    },
    [values, validate, onSubmit]
  );

  const reset = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
    setIsSubmitting(false);
  }, [initialValues]);

  return {
    values,
    errors,
    touched,
    isSubmitting,
    handleChange,
    handleBlur,
    handleSubmit,
    reset,
    // allow direct manipulation where necessary
    setValues,
    setErrors,
    setTouched,
  };
}
