import React, { useState, useEffect } from 'react';
import { useContext } from 'react';
import { AuthContext } from '../../context/auth/AuthContext';
import { AlertContext } from '../../context/alert/AlertContext';

const Admin = () => {
  const { user } = useContext(AuthContext);
  const { setAlert } = useContext(AlertContext);

  const [formData, setFormData] = useState({
    title: '',
    description: ''
  });
  const [logoFile, setLogoFile] = useState(null);
  const [currentSettings, setCurrentSettings] = useState(null);
  const [loading, setLoading] = useState(false);
  const [users, setUsers] = useState([]);
  const [userLoading, setUserLoading] = useState(false);

  useEffect(() => {
    if (!user || !user.isAdmin) {
      setAlert('Admin access required', 'danger');
      return;
    }
    fetchSettings();
    fetchUsers();
  }, [user]);

  const fetchSettings = async () => {
    try {
      const res = await fetch('/api/settings');
      const data = await res.json();
      setCurrentSettings(data);
      setFormData({
        title: data.title || '',
        description: data.description || ''
      });
    } catch (err) {
      console.error(err);
      setAlert('Failed to fetch settings', 'danger');
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleLogoChange = (e) => {
    setLogoFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const token = localStorage.getItem('token');
    if (!token || token === 'null') {
      setAlert('No valid authentication token found. Please log in again.', 'danger');
      setLoading(false);
      return;
    }

    const updateData = new FormData();
    updateData.append('title', formData.title);
    updateData.append('description', formData.description);
    if (logoFile) {
      updateData.append('logo', logoFile);
    }

    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: {
          'x-auth-token': token
        },
        body: updateData
      });
      const data = await res.json();
      if (res.ok) {
        setCurrentSettings(data);
        setAlert('Settings updated successfully', 'success');
        setLogoFile(null);
      } else {
        setAlert(data.msg || 'Update failed', 'danger');
      }
    } catch (err) {
      console.error(err);
      setAlert('Update failed', 'danger');
    }
    setLoading(false);
  };

  const fetchUsers = async () => {
    setUserLoading(true);
    try {
      const token = localStorage.getItem('token');
      if (!token || token === 'null') {
        setAlert('No valid authentication token found. Please log in again.', 'danger');
        return;
      }
      const res = await fetch('/api/users', {
        headers: {
          'x-auth-token': token
        }
      });
      const data = await res.json();
      if (res.ok) {
        setUsers(data);
      } else {
        setAlert(data.msg || 'Failed to fetch users', 'danger');
      }
    } catch (err) {
      console.error(err);
      setAlert('Failed to fetch users', 'danger');
    }
    setUserLoading(false);
  };

  const toggleAdmin = async (userId) => {
    setUserLoading(true);
    try {
      const token = localStorage.getItem('token');
      if (!token || token === 'null') {
        setAlert('No valid authentication token found. Please log in again.', 'danger');
        return;
      }
      const res = await fetch(`/api/users/${userId}`, {
        method: 'PATCH',
        headers: {
          'x-auth-token': token,
          'Content-Type': 'application/json'
        }
      });
      const data = await res.json();
      if (res.ok) {
        setAlert('User admin status updated', 'success');
        fetchUsers(); // Refresh the list
      } else {
        setAlert(data.msg || 'Failed to update user', 'danger');
      }
    } catch (err) {
      console.error(err);
      setAlert('Failed to update user', 'danger');
    }
    setUserLoading(false);
  };

  if (!user || !user.isAdmin) {
    return <div className="container">Access denied. Admin only.</div>;
  }

  if (!currentSettings) {
    return <div className="container">Loading...</div>;
  }

  return (
    <div className="container page-container">
      <h2>Site Settings</h2>
      <form onSubmit={handleSubmit} className="upload-form">
        <div className="form-group">
          <label>Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="4"
            required
          />
        </div>
        <div className="form-group">
          <label>Site Logo</label>
          <input
            type="file"
            name="logo"
            onChange={handleLogoChange}
            accept="image/*"
          />
          {currentSettings.logoUrl && (
            <img
              src={currentSettings.logoUrl}
              alt="Current logo"
              style={{ maxWidth: '200px', marginTop: '10px' }}
            />
          )}
        </div>
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Saving...' : 'Save Settings'}
        </button>
      </form>

      <h2>User Management</h2>
      {userLoading ? (
        <div>Loading users...</div>
      ) : (
        <div>
          <table className="table">
            <thead>
              <tr>
                <th style={{ padding: '0.75rem 2rem' }}>Name</th>
                <th style={{ padding: '0.75rem 2rem' }}>Email</th>
                <th style={{ padding: '0.75rem 2rem' }}>Admin</th>
                <th style={{ padding: '0.75rem 2rem' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((userItem) => (
                <tr key={userItem._id}>
                  <td style={{ padding: '0.75rem 2rem' }}>{userItem.name}</td>
                  <td style={{ padding: '0.75rem 2rem' }}>{userItem.email}</td>
                  <td style={{ padding: '0.75rem 2rem' }}>{userItem.isAdmin ? 'Yes' : 'No'}</td>
                  <td style={{ padding: '0.75rem 2rem' }}>
                    <button
                      className="btn btn-secondary btn-sm"
                      onClick={() => toggleAdmin(userItem._id)}
                      disabled={userLoading}
                    >
                      Toggle Admin
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Admin;