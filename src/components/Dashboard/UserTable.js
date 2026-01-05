import React from 'react';
import { MoreVertical, ShieldCheck, Mail } from 'lucide-react';
import './UserTable.css';

const UserTable = ({ title, users }) => {
    return (
        <div className="table-container glass">
            <div className="table-header">
                <h2 className="table-title">{title}</h2>
                <button className="btn-text">View All</button>
            </div>
            <div className="table-wrapper">
                <table className="custom-table">
                    <thead>
                        <tr>
                            <th>Entity</th>
                            <th>Role</th>
                            <th>Status</th>
                            <th>Joined</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user, index) => (
                            <tr key={index}>
                                <td>
                                    <div className="user-info-cell">
                                        <div className="user-avatar-small glass">
                                            {user.name.split(' ').map(n => n[0]).join('')}
                                        </div>
                                        <div>
                                            <div className="user-name-small">{user.name}</div>
                                            <div className="user-email-small">{user.email}</div>
                                        </div>
                                    </div>
                                </td>
                                <td>
                                    <span className={`badge role-${user.role.toLowerCase()}`}>
                                        {user.role}
                                    </span>
                                </td>
                                <td>
                                    <div className="status-cell">
                                        <span className={`status-dot ${user.status === 'Active' ? 'online' : 'offline'}`}></span>
                                        {user.status}
                                    </div>
                                </td>
                                <td>{user.joined}</td>
                                <td>
                                    <div className="actions-cell">
                                        <button className="action-btn" title="Send Mail"><Mail size={16} /></button>
                                        <button className="action-btn" title="Verify"><ShieldCheck size={16} /></button>
                                        <button className="action-btn"><MoreVertical size={16} /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default UserTable;
