import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { invoicesAPI, adoptionsAPI } from '../services/api';
import Navbar from './Navbar';
import './Invoice.css';

const Invoice = () => {
  const [searchParams] = useSearchParams();
  const [invoice, setInvoice] = useState(null);
  const [adoption, setAdoption] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadInvoiceData = async () => {
      try {
        const adoptionId = searchParams.get('adoptionId');
        
        // Try to get from localStorage first
        const storedAdoption = localStorage.getItem('adoptionData');
        const storedInvoice = localStorage.getItem('invoiceData');

        if (storedAdoption && storedInvoice) {
          setAdoption(JSON.parse(storedAdoption));
          setInvoice(JSON.parse(storedInvoice));
        } else if (adoptionId) {
          // Fetch from API
          const adoptionData = await adoptionsAPI.getById(adoptionId);
          const invoiceData = await invoicesAPI.getByAdoptionId(adoptionId);
          setAdoption(adoptionData);
          setInvoice(invoiceData);
        } else {
          // Use default data
          setAdoption({
            adopterName: 'Sarah Johnson',
            email: 'sarah.j@example.com',
            phone: '(555) 123-4567',
            address: '123 Maple Street, Springfield, IL 62704',
            dogName: 'Buddy',
            dogBreed: 'Golden Retriever',
            adoptionDate: new Date().toISOString().split('T')[0],
          });
          setInvoice({
            invoiceId: 'DOG-2023-0876',
            date: new Date().toISOString().split('T')[0],
            status: 'completed',
            adoptionFee: 150.0,
            vaccinationMedical: 75.0,
            microchipping: 25.0,
            starterKit: 50.0,
            totalAmount: 300.0,
          });
        }
      } catch (error) {
        console.error('Error loading invoice:', error);
      } finally {
        setLoading(false);
      }
    };

    loadInvoiceData();
  }, [searchParams]);

  const getCurrentDate = () => {
    const now = new Date();
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return now.toLocaleDateString('en-US', options);
  };

  const downloadInvoice = () => {
    window.print();
  };

  if (loading) {
    return <div className="loading">Loading invoice...</div>;
  }

  if (!invoice || !adoption) {
    return <div className="loading">Invoice not found</div>;
  }

  return (
    <div className="invoice-page">
      <div className="container">
        <header>
          <div className="logo">
            <i className="fas fa-paw"></i>
            <h1>DogsHome</h1>
          </div>
          <p className="subtitle">Dog Adoption Invoice</p>
        </header>

        <Navbar />

        <div className="invoice-container">
          <div className="invoice-header">
            <div className="invoice-info">
              <h2>Adoption Confirmation</h2>
              <p>Thank you for choosing to adopt from DogsHome!</p>
            </div>
            <div className="invoice-details">
              <p className="invoice-id">Invoice #: {invoice.invoiceId}</p>
              <p className="invoice-date">Date: {getCurrentDate()}</p>
              <p>
                Status:{' '}
                <span style={{ color: '#4caf50', fontWeight: 'bold' }}>
                  {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
                </span>
              </p>
            </div>
          </div>

          <div className="adoption-details">
            <div className="detail-card">
              <h3>Adopter Information</h3>
              <div className="detail-row">
                <span className="detail-label">Full Name:</span>
                <span className="detail-value">{adoption.adopterName}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Email:</span>
                <span className="detail-value">{adoption.email}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Phone:</span>
                <span className="detail-value">{adoption.phone}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Address:</span>
                <span className="detail-value">{adoption.address}</span>
              </div>
            </div>

            <div className="detail-card">
              <h3>Dog Information</h3>
              <div className="detail-row">
                <span className="detail-label">Name:</span>
                <span className="detail-value">{adoption.dogName}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Breed:</span>
                <span className="detail-value">{adoption.dogBreed}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Adoption Date:</span>
                <span className="detail-value">
                  {new Date(adoption.adoptionDate).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>

          <div className="payment-summary">
            <h3>Adoption Fee Summary</h3>
            <div className="cost-row">
              <span>Adoption Fee</span>
              <span>${invoice.adoptionFee.toFixed(2)}</span>
            </div>
            <div className="cost-row">
              <span>Vaccination & Medical</span>
              <span>${invoice.vaccinationMedical.toFixed(2)}</span>
            </div>
            <div className="cost-row">
              <span>Microchipping</span>
              <span>${invoice.microchipping.toFixed(2)}</span>
            </div>
            <div className="cost-row">
              <span>Starter Kit (Food, Leash, etc.)</span>
              <span>${invoice.starterKit.toFixed(2)}</span>
            </div>
            <div className="cost-row cost-total">
              <span>Total Amount</span>
              <span>${invoice.totalAmount.toFixed(2)}</span>
            </div>
          </div>

          <div className="invoice-actions">
            <button className="btn btn-secondary" onClick={() => window.print()}>
              <i className="fas fa-print"></i> Print Invoice
            </button>
            <button className="btn btn-primary" onClick={downloadInvoice}>
              <i className="fas fa-download"></i> Download PDF
            </button>
          </div>
        </div>

        <footer>
          <p>DogsHome &copy; 2023. All rights reserved.</p>
          <p>Contact: info@dogshome.org | Phone: (800) 555-1234</p>
        </footer>
      </div>
    </div>
  );
};

export default Invoice;


