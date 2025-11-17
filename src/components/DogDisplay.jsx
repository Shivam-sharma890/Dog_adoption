import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { dogsAPI } from '../services/api';
import Navbar from './Navbar';
import './DogDisplay.css';

const DogDisplay = () => {
  const [dogs, setDogs] = useState([]);
  const [filteredDogs, setFilteredDogs] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBreed, setSelectedBreed] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [selectedDog, setSelectedDog] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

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
    filterDogs();
  }, [searchTerm, selectedBreed, dogs]);

  const filterDogs = () => {
    let filtered = dogs;

    if (searchTerm) {
      filtered = filtered.filter(
        (dog) =>
          dog.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          dog.breed.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedBreed) {
      filtered = filtered.filter((dog) => dog.breed === selectedBreed);
    }

    setFilteredDogs(filtered);
  };

  const handleViewDetails = (dog) => {
    setSelectedDog(dog);
    setShowModal(true);
  };

  const handleAdopt = (dog) => {
    navigate(`/form?dogName=${encodeURIComponent(dog.name)}&dogBreed=${encodeURIComponent(dog.breed)}`);
    setShowModal(false);
  };

  const breeds = [...new Set(dogs.map((dog) => dog.breed))];

  if (loading) {
    return <div className="loading">Loading dogs...</div>;
  }

  return (
    <div className="dog-display-page">
      <div className="container">
        <header>
          <h1>Dog Management System</h1>
          <p className="header-desc">Browse and manage our lovely canine companions</p>
        </header>

        <Navbar />

        <div className="controls">
          <div className="search-box">
            <i className="fas fa-search"></i>
            <input
              type="text"
              id="search-input"
              placeholder="Search dogs by name or breed..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="filter-options">
            <select
              id="filter-breed"
              value={selectedBreed}
              onChange={(e) => setSelectedBreed(e.target.value)}
            >
              <option value="">All Breeds</option>
              {breeds.map((breed) => (
                <option key={breed} value={breed}>
                  {breed}
                </option>
              ))}
            </select>
          </div>

          <div className="view-options">
            <button
              className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => setViewMode('grid')}
            >
              <i className="fas fa-th"></i>
            </button>
            <button
              className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
              onClick={() => setViewMode('list')}
            >
              <i className="fas fa-list"></i>
            </button>
          </div>
        </div>

        <div className={`dogs-grid ${viewMode === 'list' ? 'list-view' : ''}`} id="dogs-container">
          {filteredDogs.map((dog) => (
            <div key={dog.id} className="dog-card">
              <div className="dog-image">
                <img src={dog.image} alt={dog.name} />
              </div>
              <div className="dog-info">
                <h3>{dog.name}</h3>
                <p className="dog-breed">{dog.breed}</p>
                <div className="dog-details">
                  <span>
                    <i className="fas fa-birthday-cake"></i> {dog.age} years
                  </span>
                  <span>
                    <i className={`fas ${dog.gender === 'Male' ? 'fa-mars' : 'fa-venus'}`}></i>{' '}
                    {dog.gender}
                  </span>
                </div>
                <p className="dog-description">{dog.description}</p>
                <div className="dog-actions">
                  <button
                    className="btn btn-primary view-details"
                    onClick={() => handleViewDetails(dog)}
                  >
                    View Details
                  </button>
                  <button className="btn btn-secondary">Edit</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {showModal && selectedDog && (
        <div className="modal" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{selectedDog.name}</h2>
              <button className="close-btn" onClick={() => setShowModal(false)}>
                &times;
              </button>
            </div>
            <div className="modal-body">
              <div className="dog-image-large">
                <img src={selectedDog.image} alt={selectedDog.name} />
              </div>
              <div className="dog-details-full">
                <h3>About Me</h3>
                <div className="detail-item">
                  <span className="detail-label">Breed:</span>
                  <span className="detail-value">{selectedDog.breed}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Age:</span>
                  <span className="detail-value">{selectedDog.age} years</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Gender:</span>
                  <span className="detail-value">{selectedDog.gender}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Color:</span>
                  <span className="detail-value">{selectedDog.color}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Temperament:</span>
                  <span className="detail-value">{selectedDog.temperament}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Health Status:</span>
                  <span className="detail-value">{selectedDog.health}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Description:</span>
                  <p className="detail-value">{selectedDog.description}</p>
                </div>

                <div className="dog-traits">
                  {selectedDog.traits?.map((trait, index) => (
                    <span key={index} className="trait">
                      {trait}
                    </span>
                  ))}
                </div>

                <button className="adopt-btn" onClick={() => handleAdopt(selectedDog)}>
                  Adopt This Dog
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DogDisplay;


