import React, { useState } from 'react';

export default function EmployeeForm() {
  const [form, setForm] = useState({
    name: '',
    designation: '',
    location: '',
    salary: ''
  });

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    // As requested: do not post data. Just show it in a simple alert/console.
    console.log('Form data (not posted):', form);
    alert('Form submitted (data not posted). See console for values.');
    setForm({ name: '', designation: '', location: '', salary: '' });
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-8">
        <div className="card">
          <div className="card-body">
            <h3 className="card-title mb-3">Employee Form</h3>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input name="name" value={form.name} onChange={handleChange} className="form-control" required />
              </div>
              <div className="mb-3">
                <label className="form-label">Designation</label>
                <input name="designation" value={form.designation} onChange={handleChange} className="form-control" required />
              </div>
              <div className="mb-3">
                <label className="form-label">Location</label>
                <input name="location" value={form.location} onChange={handleChange} className="form-control" />
              </div>
              <div className="mb-3">
                <label className="form-label">Salary</label>
                <input name="salary" value={form.salary} onChange={handleChange} className="form-control" type="number" />
              </div>
              <div className="d-flex gap-2">
                <button className="btn btn-primary" type="submit">Submit</button>
                <button className="btn btn-secondary" type="button" onClick={() => setForm({ name: '', designation: '', location: '', salary: '' })}>Reset</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
