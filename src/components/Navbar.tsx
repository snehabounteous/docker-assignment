import React from 'react';
import { useTasks } from '../context/TaskContext';

const Navbar: React.FC = () => {
  const { tasks } = useTasks();

  return (
    <nav className="navbar">
      <h2>📋 To-Do App</h2>
      <span>{tasks.length} task(s)</span>
    </nav>
  );
};

export default Navbar;
