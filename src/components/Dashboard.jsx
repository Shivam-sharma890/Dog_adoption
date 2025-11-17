import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { dashboardAPI, dogsAPI, authAPI } from '../services/api';
import Navbar from './Navbar';
import './Dashboard.css';

const Dashboard = () => {
  const [stats, setStats] = useState({
    available: 0,
    adopted: 0,
    pending: 0,
  });
  const [recentDogs, setRecentDogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const loadData = async () => {
      try {
        const statsData = await dashboardAPI.getStats();
        setStats(statsData);

        const dogs = await dogsAPI.getAll();
        setRecentDogs(dogs.slice(0, 3));
      } catch (error) {
        console.error('Error loading dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const handleLogout = () => {
    authAPI.logout();
    navigate('/login');
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="dashboard-container">
      <div className="container">
        <header>
          <div className="logo">
            <i className="fas fa-paw"></i>
            <h1>Dog Adoption Dashboard</h1>
          </div>
          <Navbar />
          <div className="user-info">
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </div>
        </header>

        <div className="dashboard-grid">
          <div className="stat-card available">
            <div className="card-header">
              <div className="card-title">AVAILABLE DOGS</div>
              <div className="card-icon">
                <i className="fas fa-dog"></i>
              </div>
            </div>
            <div className="stat-number">{stats.available}</div>
            <div className="stat-change positive">
              <i className="fas fa-arrow-up"></i> +4 since last week
            </div>
          </div>

          <div className="stat-card adopted">
            <div className="card-header">
              <div className="card-title">ADOPTED DOGS</div>
              <div className="card-icon">
                <i className="fas fa-home"></i>
              </div>
            </div>
            <div className="stat-number">{stats.adopted}</div>
            <div className="stat-change positive">
              <i className="fas fa-arrow-up"></i> +8 since last week
            </div>
          </div>

          <div className="stat-card pending">
            <div className="card-header">
              <div className="card-title">PENDING ADOPTIONS</div>
              <div className="card-icon">
                <i className="fas fa-clock"></i>
              </div>
            </div>
            <div className="stat-number">{stats.pending}</div>
            <div className="stat-change negative">
              <i className="fas fa-arrow-down"></i> -3 since last week
            </div>
          </div>
        </div>

        <div className="charts-container">
          <div className="chart-card">
            <div className="chart-header">
              <div className="chart-title">Adoption Trends</div>
              <div className="chart-actions">
                <select>
                  <option>Last 7 Days</option>
                  <option>Last 30 Days</option>
                  <option>Last 3 Months</option>
                </select>
              </div>
            </div>
            <div className="chart-placeholder">
              Adoption Trends Chart (would display here in a real application)
            </div>
          </div>

          <div className="chart-card">
            <div className="chart-header">
              <div className="chart-title">Recent Activities</div>
            </div>
            <ul className="dog-list">
              {recentDogs.map((dog) => (
                <li key={dog.id} className="dog-item">
                  <img src={dog.image} alt={dog.name} className="dog-avatar" />
                  <div className="dog-info">
                    <h4>{dog.name}</h4>
                    <p>
                      {dog.breed} • {dog.age} years
                    </p>
                  </div>
                  <span className={`dog-status status-${dog.status}`}>
                    {dog.status.charAt(0).toUpperCase() + dog.status.slice(1)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;


