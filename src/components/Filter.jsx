import { useState, useEffect } from 'react';
import { dogsAPI } from '../services/api';
import Navbar from './Navbar';
import './Filter.css';

const Filter = () => {
  const [dogs, setDogs] = useState([]);
  const [filteredDogs, setFilteredDogs] = useState([]);
  const [filters, setFilters] = useState({
    status: 'all',
    breed: 'all',
    age: 0,
  });
  const [sortBy, setSortBy] = useState('name');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDogs = async () => {
      try {
        const data = await dogsAPI.getAll();
        setDogs(data);
        setFilteredDogs(data);
      } catch (error) {
        console.error('Error loading dogs:', error);
      } finally {
        setLoading(false);
      }
    };

    loadDogs();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [filters, sortBy, dogs]);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const applyFilters = () => {
    let filtered = [...dogs];

    // Status filter
    if (filters.status !== 'all') {
      filtered = filtered.filter((dog) => dog.status === filters.status);
    }

    // Breed filter
    if (filters.breed !== 'all') {
      filtered = filtered.filter((dog) => dog.breed.toLowerCase() === filters.breed.toLowerCase());
    }

    // Age filter
    if (filters.age !== 0) {
      filtered = filtered.filter((dog) => dog.age <= parseInt(filters.age));
    }

    // Sort
    filtered.sort((a, b) => {
      if (sortBy === 'name') {
        return a.name.localeCompare(b.name);
      } else if (sortBy === 'age') {
        return a.age - b.age;
      } else if (sortBy === 'breed') {
        return a.breed.localeCompare(b.breed);
      }
      return 0;
    });

    setFilteredDogs(filtered);
  };

  const resetFilters = () => {
    setFilters({
      status: 'all',
      breed: 'all',
      age: 0,
    });
    setSortBy('name');
  };

  const breeds = [...new Set(dogs.map((dog) => dog.breed))];

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="filter-page">
      <div className="container">
        <header>
          <div className="logo">
            <i className="fas fa-paw"></i>
            <h1>DogsHome</h1>
          </div>
          <p className="subtitle">Find your perfect Friend</p>
        </header>

        <Navbar />

        <section className="filter-section">
          <h2>Filter Dogs</h2>
          <div className="filter-grid">
            <div className="filter-group">
              <label htmlFor="status-filter">Status</label>
              <select
                id="status-filter"
                className="filter-control"
                value={filters.status}
                onChange={(e) => handleFilterChange('status', e.target.value)}
              >
                <option value="all">All Statuses</option>
                <option value="available">Available</option>
                <option value="adopted">Adopted</option>
                <option value="pending">Pending</option>
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="breed-filter">Breed</label>
              <select
                id="breed-filter"
                className="filter-control"
                value={filters.breed}
                onChange={(e) => handleFilterChange('breed', e.target.value)}
              >
                <option value="all">All Breeds</option>
                {breeds.map((breed) => (
                  <option key={breed} value={breed.toLowerCase()}>
                    {breed}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="age-filter">
                Age: <span className="age-value">{filters.age === 0 ? 'Any' : `${filters.age} years or younger`}</span>
              </label>
              <input
                type="range"
                id="age-filter"
                className="age-slider"
                min="0"
                max="15"
                value={filters.age}
                onChange={(e) => handleFilterChange('age', e.target.value)}
              />
            </div>
          </div>

          <div className="actions">
            <button id="reset-filters" className="btn btn-secondary" onClick={resetFilters}>
              Reset Filters
            </button>
          </div>
        </section>

        <section className="results-section">
          <div className="results-header">
            <div className="results-count">
              Showing <span id="count">{filteredDogs.length}</span> dogs
            </div>
            <div className="sort-by">
              <select id="sort-by" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="name">Sort by Name</option>
                <option value="age">Sort by Age</option>
                <option value="breed">Sort by Breed</option>
              </select>
            </div>
          </div>

          <div className="dogs-grid">
            {filteredDogs.length === 0 ? (
              <div className="no-results">
                <i className="fas fa-search"></i>
                <h3>No dogs match your filters</h3>
                <p>Try adjusting your filters to see more results</p>
              </div>
            ) : (
              filteredDogs.map((dog) => (
                <div key={dog.id} className="dog-card">
                  <div className="dog-image">
                    <img src={dog.image} alt={dog.name} />
                  </div>
                  <div className="dog-info">
                    <h3 className="dog-name">{dog.name}</h3>
                    <p className="dog-details">
                      {dog.breed} • {dog.age} years old
                    </p>
                    <p className="dog-details">{dog.description}</p>
                    <span className={`dog-status status-${dog.status}`}>
                      {dog.status.charAt(0).toUpperCase() + dog.status.slice(1)}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Filter;


