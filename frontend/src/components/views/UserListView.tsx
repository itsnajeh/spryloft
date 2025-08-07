import React, { useState, useEffect } from 'react';
import { UserService } from '../../services/UserService';
import { User } from '../../types';

interface UserListProps {
  onUserSelect?: (user: User) => void;
  refreshTrigger?: number;
}

const UserListView: React.FC<UserListProps> = ({ onUserSelect, refreshTrigger }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const fetchedUsers = await UserService.getAllUsers();
      setUsers(fetchedUsers);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [refreshTrigger]);

  if (loading) {
    return <div className="loading">Loading users...</div>;
  }

  if (error) {
    return (
      <div className="error">
        <p>Error: {error}</p>
        <button onClick={fetchUsers}>Retry</button>
      </div>
    );
  }

  return (
    <div className="user-list">
      <h2>Users</h2>
      {users.length === 0 ? (
        <p>No users found.</p>
      ) : (
        <div className="users-grid">
          {users.map((user) => (
            <div 
              key={user.id} 
              className="user-card"
              onClick={() => onUserSelect && onUserSelect(user)}
            >
              <h3>{user.name}</h3>
              <p>{user.email}</p>
              {user.created_at && (
                <small>Created: {new Date(user.created_at).toLocaleDateString()}</small>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UserListView;
