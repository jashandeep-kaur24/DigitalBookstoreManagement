import React, { useEffect, useState } from 'react';
import authService from '../services/Authservice.js';
import { useAuth } from '../context/AuthContext';

export default function Profile() {
  const { user: ctxUser, updateUser: contextUpdateUser } = useAuth?.() ?? {};
  const storedUser = authService.getCurrentUser();
  const initial = {
    name: storedUser?.name ?? storedUser?.Name ?? '',
    email: storedUser?.email ?? storedUser?.Email ?? '',
    password: '',
    currentPassword: ''
  };

  const [form, setForm] = useState(initial);
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    setForm({
      name: storedUser?.name ?? storedUser?.Name ?? '',
      email: storedUser?.email ?? storedUser?.Email ?? '',
      password: '',
      currentPassword: ''
    });
  }, [storedUser?.email]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    setError('');
    setMsg('');
  };

  console.log(form);

  const handleEditToggle = () => {
    setError('');
    setMsg('');
    setEditing(prev => !prev);
    if (editing) {
      setForm({
        name: storedUser?.name ?? storedUser?.Name ?? '',
        email: storedUser?.email ?? storedUser?.Email ?? '',
        password: '',
        currentPassword: ''
      });
    }
  };

  const hasChanges = () => {
    const prevName = storedUser?.name ?? storedUser?.Name ?? '';
    const prevEmail = storedUser?.email ?? storedUser?.Email ?? '';
    const nameChanged = (form.name ?? '').trim() !== prevName;
    const emailChanged = (form.email ?? '').trim() !== prevEmail;
    const passwordChanged = !!form.password;
    return nameChanged || emailChanged || passwordChanged;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMsg('');

    if (!form.name.trim() || !form.email.trim()) {
      setError('Name and email are required.');
      return;
    }

    if (hasChanges() && !form.currentPassword) {
      setError('Please provide your current password to confirm changes.');
      return;
    }

    const payload = {
      Name: form.name.trim(),
      Email: form.email.trim(),
    };

    if (form.password) {
      payload.Password = form.password; 
    } else if (form.currentPassword) {
      payload.Password = form.currentPassword; 
    }

    if (form.currentPassword) {
      payload.CurrentPassword = form.currentPassword;
    }

    try {
      setLoading(true);
      await authService.updateUser(payload);

      const localUser = JSON.parse(localStorage.getItem('user') || '{}');
      const newUser = {
        ...localUser,
        name: payload.Name,
        Name: payload.Name,
        email: payload.Email,
        Email: payload.Email,
      };
      localStorage.setItem('user', JSON.stringify(newUser));
      if (typeof contextUpdateUser === 'function') {
        try { contextUpdateUser(newUser); } catch { /* ignore */ }
      }

      setMsg('Profile updated successfully.');
      setEditing(false);
      setForm(prev => ({ ...prev, password: '', currentPassword: '' }));
    } catch (err) {
      console.error(err);
      console.error('API error body:', err.response?.data);

      const apiData = err?.response?.data;
      let message = 'Could not update profile. Try again later.';

      if (apiData) {
        if (typeof apiData === 'string') {
          message = apiData;
        } else if (apiData.errors && typeof apiData.errors === 'object') {
          const msgs = [];
          Object.values(apiData.errors).forEach(v => {
            if (Array.isArray(v)) msgs.push(...v);
            else if (v) msgs.push(String(v));
          });
          if (msgs.length) message = msgs.join(' ');
          else message = apiData.title || apiData.message || JSON.stringify(apiData);
        } else {
          message = apiData.title || apiData.message || JSON.stringify(apiData);
        }
      } else {
        message = err.message || message;
      }

      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const initialLetter = (form.name || 'U').trim().charAt(0).toUpperCase();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-6">
        <div className="flex items-start gap-6">
          <div className="flex-shrink-0">
            <div
              className="w-20 h-20 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center text-2xl font-bold"
              aria-hidden="true"
              title={form.name}
            >
              {initialLetter}
            </div>
          </div>

          <div className="flex-1">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-2xl font-bold text-gray-800">Profile</h2>
              <button
                onClick={handleEditToggle}
                title={editing ? 'Cancel edit' : 'Edit profile'}
                className="p-2 rounded-md hover:bg-gray-100"
                aria-pressed={editing}
              >
                <i className={`bi ${editing ? 'bi-x-lg text-gray-600' : 'bi-pencil text-gray-600'}`} />
              </button>
            </div>

            {msg && <div className="text-sm text-green-600 mb-3">{msg}</div>}
            {error && <div className="text-sm text-red-600 mb-3">{error}</div>}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full name</label>
                {editing ? (
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className="w-full h-10 px-3 border-0 border-b-2 border-[#cfe7e2] focus:outline-none text-sm"
                    required
                  />
                ) : (
                  <div className="py-2 text-gray-800">{form.name}</div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                {editing ? (
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full h-10 px-3 border-0 border-b-2 border-[#cfe7e2] focus:outline-none text-sm"
                    required
                  />
                ) : (
                  <div className="py-2 text-gray-800">{form.email}</div>
                )}
              </div>

              {editing && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">New password (optional)</label>
                    <input
                      name="password"
                      type="password"
                      value={form.password}
                      onChange={handleChange}
                      className="w-full h-10 px-3 border-0 border-b-2 border-[#cfe7e2] focus:outline-none text-sm"
                      placeholder="••••••••"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Current password (required to save changes)</label>
                    <input
                      name="currentPassword"
                      type="password"
                      value={form.currentPassword}
                      onChange={handleChange}
                      className="w-full h-10 px-3 border-0 border-b-2 border-[#f1c1c1] focus:outline-none text-sm"
                      placeholder="Enter current password"
                      required={hasChanges()}
                    />
                  </div>
                </>
              )}

              <div className="flex items-center gap-3">
                {editing ? (
                  <>
                    <button
                      type="submit"
                      disabled={loading}
                      className="inline-flex items-center justify-center px-4 py-2 rounded-full text-white font-medium bg-teal-600 hover:bg-teal-700"
                      style={{  }}
                    >
                      {loading ? 'Saving...' : 'Save changes'}
                    </button>

                    <button
                      type="button"
                      onClick={handleEditToggle}
                      className="px-3 py-2 rounded-md border border-teal-700 text-sm text-teal-700 hover:bg-gray-600 hover:text-white font-500"
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <div className="text-sm text-gray-400"></div>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}