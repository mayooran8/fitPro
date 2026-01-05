import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar/Sidebar';
import './App.css';

import StatCard from './components/Dashboard/StatCard';
import UserTable from './components/Dashboard/UserTable';
import { Users, DollarSign, Calendar, Activity, Zap, PlayCircle } from 'lucide-react';

// Mock Data
const adminStats = [
  { title: "Total Revenue", value: "$45,280", change: "+12.5%", icon: DollarSign, isPositive: true },
  { title: "Active Trainers", value: "124", change: "+4.2%", icon: Users, isPositive: true },
  { title: "Seekers Joined", value: "1,840", change: "+18.3%", icon: Activity, isPositive: true },
  { title: "New Bookings", value: "342", change: "-2.1%", icon: Calendar, isPositive: false },
];

const resentUsers = [
  { name: "John Smith", email: "john@yoga.com", role: "Trainer", status: "Active", joined: "2 hours ago" },
  { name: "Sarah Connor", email: "sarah@gym.com", role: "Seeker", status: "Active", joined: "5 hours ago" },
  { name: "Mike Tyson", email: "mike@box.com", role: "Trainer", status: "Offline", joined: "1 day ago" },
  { name: "Ellen Ripley", email: "ellen@alien.com", role: "Seeker", status: "Active", joined: "2 days ago" },
];

const AdminOverview = () => (
  <div className="page-content animate-fade-in">
    <div className="page-header">
      <h1>Admin <span className="gradient-text">Overview</span></h1>
      <p className="text-muted">Welcome back, Super Admin. Here's what's happening today.</p>
    </div>

    <div className="stats-grid">
      {adminStats.map((stat, i) => <StatCard key={i} {...stat} />)}
    </div>

    <UserTable title="Recent User Activity" users={resentUsers} />
  </div>
);

const TrainerDashboard = () => (
  <div className="page-content animate-fade-in">
    <div className="page-header">
      <h1>Trainer <span className="gradient-text">Panel</span></h1>
      <p className="text-muted">Manage your students and upcoming sessions.</p>
    </div>
    <div className="stats-grid">
      <StatCard title="Total Sessions" value="28" change="+2" icon={PlayCircle} isPositive={true} />
      <StatCard title="Active Students" value="12" change="+3" icon={Users} isPositive={true} />
      <StatCard title="Earnings" value="$1,420" change="+$320" icon={DollarSign} isPositive={true} />
    </div>
    <div className="card mt-2">
      <h2>Upcoming Session</h2>
      <div className="booking-alert glass mt-1">
        <Zap size={20} color="#8b5cf6" />
        <div>
          <strong>HIIT Workout</strong> - Sarah Connor
          <p className="text-muted">Today at 4:30 PM (Virtual)</p>
        </div>
        <button className="btn-primary" style={{ marginLeft: 'auto' }}>Join Call</button>
      </div>
    </div>
  </div>
);

const UserDashboard = () => (
  <div className="page-content animate-fade-in">
    <div className="page-header">
      <h1>My <span className="gradient-text">Progress</span></h1>
      <p className="text-muted">Keep pushing! You're 80% through your weekly goal.</p>
    </div>
    <div className="stats-grid">
      <StatCard title="Workouts" value="4/5" change="Goal: 5" icon={Zap} isPositive={true} />
      <StatCard title="Calories" value="1,240" change="Avg: 300" icon={Activity} isPositive={true} />
      <StatCard title="Minutes" value="240" change="+45m" icon={Calendar} isPositive={true} />
    </div>
    <div className="card mt-2">
      <h2>Available Trainers</h2>
      <div className="trainer-scroll-x">
        {[1, 2, 3].map(i => (
          <div key={i} className="trainer-mini-card glass">
            <div className="avatar">TS</div>
            <strong>Trainer {i}</strong>
            <p>Yoga & HIIT</p>
            <button className="btn-primary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}>Book</button>
          </div>
        ))}
      </div>
    </div>
  </div>
);

function App() {
  // Simulating role for UI demonstration: 'admin', 'trainer', or 'user'
  const [role, setRole] = useState('admin');

  return (
    <BrowserRouter>
      <div className="app-container">
        <Sidebar role={role} />

        <main className="main-content">
          <header className="top-header glass">
            <div className="header-search">
              <input type="text" placeholder="Search trainers, workouts..." className="glass" />
            </div>
            <div className="user-profile">
              <div className="role-selector">
                <select value={role} onChange={(e) => setRole(e.target.value)} className="glass">
                  <option value="admin">Admin View</option>
                  <option value="trainer">Trainer View</option>
                  <option value="user">User View</option>
                </select>
              </div>
              <div className="avatar glass">JD</div>
            </div>
          </header>

          <div className="content-area">
            <Routes>
              {/* Admin Routes */}
              {role === 'admin' && (
                <>
                  <Route path="/admin" element={<AdminOverview />} />
                  <Route path="*" element={<Navigate to="/admin" />} />
                </>
              )}

              {/* Trainer Routes */}
              {role === 'trainer' && (
                <>
                  <Route path="/trainer" element={<TrainerDashboard />} />
                  <Route path="*" element={<Navigate to="/trainer" />} />
                </>
              )}

              {/* User Routes */}
              {role === 'user' && (
                <>
                  <Route path="/dashboard" element={<UserDashboard />} />
                  <Route path="*" element={<Navigate to="/dashboard" />} />
                </>
              )}

              <Route path="/" element={<Navigate to={role === 'admin' ? '/admin' : role === 'trainer' ? '/trainer' : '/dashboard'} />} />
            </Routes>
          </div>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
