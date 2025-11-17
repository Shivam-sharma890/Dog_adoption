import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { adoptionsAPI, invoicesAPI } from '../services/api';
import Navbar from './Navbar';
import './Form.css';

const Form = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    adopterName: '',
    email: '',
    phone: '',
    address: '',
    dogName: searchParams.get('dogName') || '',
    dogBreed: searchParams.get('dogBreed') || '',
    adoptionDate: new Date().toISOString().split('T')[0],
    feedback: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    // Pre-fill dog name and breed from URL params
    const dogName = searchParams.get('dogName');
    const dogBreed = searchParams.get('dogBreed');
    if (dogName || dogBreed) {
      setFormData((prev) => ({
        ...prev,
        dogName: dogName || prev.dogName,
        dogBreed: dogBreed || prev.dogBreed,
      }));
    }
  }, [searchParams]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage('');

    try {
      // Create adoption record
      const adoption = await adoptionsAPI.create({
        ...formData,
        status: 'pending',
      });

      // Create invoice
      const invoiceData = {
        invoiceId: `DOG-${new Date().getFullYear()}-${Math.floor(Math.random() * 10000)}`,
        adoptionId: adoption.id,
        date: new Date().toISOString().split('T')[0],
        status: 'completed',
        adoptionFee: 150.0,
        vaccinationMedical: 75.0,
        microchipping: 25.0,
        starterKit: 50.0,
        totalAmount: 300.0,
      };

      const invoice = await invoicesAPI.create(invoiceData);

      // Store in localStorage for invoice page
      localStorage.setItem('adoptionData', JSON.stringify(adoption));
      localStorage.setItem('invoiceData', JSON.stringify(invoice));

      setMessage('Form submitted successfully! Redirecting to invoice...');
      setTimeout(() => {
        navigate(`/invoice?adoptionId=${adoption.id}`);
      }, 1500);
    } catch (error) {
      console.error('Error submitting form:', error);
      setMessage('Error submitting form. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="form-page">
      <div className="form-container">
        <h2>Dog Adoption Information</h2>
        <Navbar />

        <form id="adoptionForm" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="adopterName">Adopter's Full Name</label>
            <input
              type="text"
              id="adopterName"
              name="adopterName"
              placeholder="Enter your full name"
              value={formData.adopterName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group-inline">
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="address">Home Address</label>
            <textarea
              id="address"
              name="address"
              placeholder="Enter your address"
              value={formData.address}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <div className="form-group-inline">
            <div className="form-group">
              <label htmlFor="dogName">Dog's Name</label>
              <input
                type="text"
                id="dogName"
                name="dogName"
                placeholder="Enter pet's name"
                value={formData.dogName}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="dogBreed">Dog Breed</label>
              <select
                id="dogBreed"
                name="dogBreed"
                value={formData.dogBreed}
                onChange={handleChange}
                required
              >
                <option value="">-- Select --</option>
                <option>Labrador</option>
                <option>German Shepherd</option>
                <option>Bulldog</option>
                <option>Golden Retriever</option>
                <option>Husky</option>
                <option>Beagle</option>
                <option>Other</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="adoptionDate">Adoption Date</label>
            <input
              type="date"
              id="adoptionDate"
              name="adoptionDate"
              value={formData.adoptionDate}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="feedback">Feedback / Comments</label>
            <textarea
              id="feedback"
              name="feedback"
              placeholder="Share your experience or suggestions"
              value={formData.feedback}
              onChange={handleChange}
            ></textarea>
          </div>

          {message && (
            <div className={`confirmation-message ${message.includes('Error') ? 'error' : 'success'}`}>
              {message}
            </div>
          )}

          <button type="submit" disabled={submitting}>
            {submitting ? 'Submitting...' : 'Submit Information'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Form;


