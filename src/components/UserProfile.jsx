// File: src/components/UserProfile.jsx
import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useUser } from '../context/UserContext';

const UserProfile = () => {
  const { theme } = useTheme();
  const { user, isAuthenticated, login, logout, updateProfile, isLoading } = useUser();
  
  // State for Login Form
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  
  // State for Profile Edit
  const [editMode, setEditMode] = useState(false);
  const [name, setName] = useState(user?.name || '');

  const handleLogin = (e) => {
    e.preventDefault();
    login(email, password);
    setEmail('');
    setPassword('');
  };

  const handleUpdateProfile = (e) => {
    e.preventDefault();
    updateProfile({ name });
    setEditMode(false);
  };

  if (!isAuthenticated) {
    return (
      <div className={`user-profile ${theme}`}>
        <h2>Login</h2>
        <form onSubmit={handleLogin} className="login-form">
          <div className="form-group">
            <label>Email:</label>
            <input 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
            />
          </div>

          <div className="form-group">
            <label>Password:</label>
            <input 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
            />
          </div>

          <button type="submit" disabled={isLoading} className="btn-primary">
            {isLoading ? 'Logging in...' : 'Login'}
          </button>
        </form>
        
        <div className="demo-credentials">
          <strong>Demo:</strong> Use any email and password
        </div>
      </div>
    );
  }

  return (
    <div className={`user-profile ${theme}`}>
      <h2>User Profile</h2>
      
      {!editMode ? (
        <div className="profile-info">
          <div className="user-avatar">{user.avatar}</div>
          <div className="details">
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>
          </div>
          <button onClick={() => setEditMode(true)} className="btn-outline">
            Edit Profile
          </button>
        </div>
      ) : (
        <form onSubmit={handleUpdateProfile} className="edit-form">
          <div className="form-group">
            <label>Name:</label>
            <input 
              type="text" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              required 
            />
          </div>
          
          <div className="form-actions">
            <button type="submit" className="btn-primary">
              Save
            </button>
            <button type="button" onClick={() => setEditMode(false)} className="btn-secondary">
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default UserProfile;