import React, { useState } from 'react';
import { ChevronDown, Plus, Settings } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState('Select Project');

  return (
    <nav className="navbar">
      <div className="nav-left">
        <div className="project-dropdown">
          <button 
            className="dropdown-trigger"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          >
            {selectedProject}
            <ChevronDown size={18} />
          </button>
          
          {isDropdownOpen && (
            <div className="glass-panel" style={{ position: 'absolute', top: '100%', left: 0, marginTop: '8px', minWidth: '200px', display: 'flex', flexDirection: 'column', padding: '8px' }}>
              {/* We will map projects here later */}
              <button 
                className="glass-button" 
                style={{ width: '100%', justifyContent: 'flex-start', border: 'none', background: 'transparent' }}
                onClick={() => { setSelectedProject('Project Alpha'); setIsDropdownOpen(false); }}
              >
                Project Alpha
              </button>
              <button 
                className="glass-button" 
                style={{ width: '100%', justifyContent: 'flex-start', border: 'none', background: 'transparent' }}
                onClick={() => { setSelectedProject('Project Beta'); setIsDropdownOpen(false); }}
              >
                Project Beta
              </button>
            </div>
          )}
        </div>
      </div>
      
      <div className="nav-right">
        <button className="glass-button primary">
          <Plus size={18} />
          New Project
        </button>
        <button className="icon-button" aria-label="Settings">
          <Settings size={20} />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
