import { useState } from 'react';
import { useApp } from '../context/AppContext.jsx';
import { initialProfile } from '../data/courses.js';
import Reveal from '../components/Reveal.jsx';

function validate(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = 'Enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.email = 'Enter a valid email address.';
  const goal = Number(form.weeklyGoal);
  if (!Number.isInteger(goal) || goal < 1 || goal > 60) errors.weeklyGoal = 'Use a whole number from 1 to 60.';
  return errors;
}

function Field({ id, label, error, as: Control = 'input', children, ...props }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <Control id={id} name={id} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} {...props}>
        {children}
      </Control>
      {error && <p className="error" id={`${id}-error`}>{error}</p>}
    </div>
  );
}

export default function Profile() {
  const { profile, dispatch } = useApp();
  const [form, setForm] = useState(profile);
  const [errors, setErrors] = useState({});
  const dirty = Object.keys(profile).some((key) => String(profile[key]) !== String(form[key]));

  const bind = (key) => ({
    id: key,
    value: form[key],
    error: errors[key],
    onChange: (event) => {
      setForm({ ...form, [key]: event.target.value });
      setErrors({ ...errors, [key]: undefined });
    },
  });

  const handleSubmit = (event) => {
    event.preventDefault();
    const found = validate(form);
    setErrors(found);
    const [firstInvalid] = Object.keys(found);
    if (firstInvalid) {
      event.currentTarget.elements[firstInvalid].focus();
      return;
    }
    const clean = {
      ...form,
      name: form.name.trim(),
      email: form.email.trim(),
      program: form.program.trim(),
      bio: form.bio.trim(),
      weeklyGoal: Number(form.weeklyGoal),
    };
    setForm(clean);
    dispatch({ type: 'SAVE_PROFILE', profile: clean });
  };

  const reset = () => {
    if (!window.confirm('Restore all demo data? Your changes will be lost.')) return;
    dispatch({ type: 'RESET' });
    setForm({ ...initialProfile });
    setErrors({});
  };

  return (
    <>
      <Reveal as="section" className="page-heading" aria-labelledby="page-title">
        <h1 id="page-title">Profile</h1>
        <p>There is no account or server. These details stay in this browser.</p>
      </Reveal>

      <Reveal as="form" className="profile-form" onSubmit={handleSubmit} noValidate amount={0.1}>
        <Field label="Full name" autoComplete="name" {...bind('name')} />
        <Field label="Email" type="email" autoComplete="email" {...bind('email')} />
        <Field label="Program" {...bind('program')} />
        <Field label="Year of study" as="select" {...bind('year')}>
          {['1', '2', '3', '4'].map((year) => (
            <option key={year} value={year}>Year {year}</option>
          ))}
        </Field>
        <Field label="Weekly study goal (hours)" type="number" min="1" max="60" {...bind('weeklyGoal')} />
        <div className="wide">
          <Field label="About you" as="textarea" rows={4} maxLength={240} {...bind('bio')} />
        </div>

        <div className="form-actions wide">
          <button type="submit" className="button" disabled={!dirty}>Save changes</button>
          <button type="button" className="button button-outline" disabled={!dirty} onClick={() => { setForm(profile); setErrors({}); }}>
            Discard
          </button>
          <span className="meta">{dirty ? 'Unsaved changes are lost if you leave this page.' : 'All changes saved.'}</span>
        </div>
      </Reveal>

      <Reveal as="section" className="reset" aria-labelledby="reset-title" amount={0.1}>
        <h2 id="reset-title">Demo data</h2>
        <p>Return courses, profile and activity to their starting values.</p>
        <button type="button" className="link-button" onClick={reset}>Reset demo data</button>
      </Reveal>
    </>
  );
}
