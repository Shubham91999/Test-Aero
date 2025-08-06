import React, { useState, useEffect } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import axios from 'axios';
import toast, { Toaster } from 'react-hot-toast';
import { Truck, Zap, TrendingUp, Info, AlertCircle } from 'lucide-react';
import TruckConfigurationForm from './components/TruckConfigurationForm';
import PredictionResult from './components/PredictionResult';
import Header from './components/Header';
import Footer from './components/Footer';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

function App() {
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [apiStatus, setApiStatus] = useState('checking');
  const [featureOptions, setFeatureOptions] = useState({});

  const form = useForm({
    defaultValues: {
      tractor: '',
      sleeper_length: '',
      hood: '',
      bumper: '',
      mirrors: '',
      fairings: '',
      side_extenders: '',
      side_of_cab_exhaust: '',
      air_cleaner: '',
      air_dam: '',
      turning_vanes: '',
      wheel_close_outs: '',
      wheel_covers: '',
      tandem_fairings: '',
      lower_fairing_extenders: '',
      visor: '',
      hood_mirrors: '',
      cab_spot_lamps: '',
      upper_side_extender_lamps: '',
      lower_side_extender_lamps: '',
      beacon_lights: '',
      fender_flares: '',
      satellite_receiver: ''
    }
  });

  // Check API health on component mount
  useEffect(() => {
    checkApiHealth();
    loadFeatureOptions();
  }, []);

  const checkApiHealth = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/health`);
      setApiStatus('healthy');
      if (response.data.model_loaded) {
        toast.success('API connected and model loaded successfully!');
      } else {
        toast.error('API connected but model not loaded');
      }
    } catch (error) {
      setApiStatus('error');
      toast.error('Failed to connect to API. Please ensure the backend is running.');
    }
  };

  const loadFeatureOptions = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/features`);
      setFeatureOptions(response.data.features);
    } catch (error) {
      console.error('Failed to load feature options:', error);
    }
  };

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const response = await axios.post(`${API_BASE_URL}/predict`, data);
      setPrediction(response.data);
      toast.success('Prediction completed successfully!');
    } catch (error) {
      console.error('Prediction error:', error);
      toast.error(error.response?.data?.detail || 'Failed to get prediction');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    form.reset();
    setPrediction(null);
    toast.success('Form reset successfully');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Toaster position="top-right" />
      
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Status Banner */}
          <div className="mb-8">
            {apiStatus === 'checking' && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex items-center space-x-2">
                <AlertCircle className="h-5 w-5 text-yellow-600" />
                <span className="text-yellow-800">Checking API connection...</span>
              </div>
            )}
            {apiStatus === 'healthy' && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center space-x-2">
                <Zap className="h-5 w-5 text-green-600" />
                <span className="text-green-800">API connected and ready for predictions</span>
              </div>
            )}
            {apiStatus === 'error' && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center space-x-2">
                <AlertCircle className="h-5 w-5 text-red-600" />
                <span className="text-red-800">API connection failed. Please check if the backend is running.</span>
              </div>
            )}
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Configuration Form */}
            <div className="space-y-6">
              <div className="card">
                <div className="flex items-center space-x-3 mb-6">
                  <Truck className="h-6 w-6 text-primary-600" />
                  <h2 className="text-2xl font-bold text-gray-900">Truck Configuration</h2>
                </div>
                
                <FormProvider {...form}>
                  <TruckConfigurationForm 
                    onSubmit={onSubmit} 
                    loading={loading}
                    featureOptions={featureOptions}
                    onReset={resetForm}
                  />
                </FormProvider>
              </div>
            </div>

            {/* Prediction Results */}
            <div className="space-y-6">
              <div className="card">
                <div className="flex items-center space-x-3 mb-6">
                  <TrendingUp className="h-6 w-6 text-primary-600" />
                  <h2 className="text-2xl font-bold text-gray-900">Prediction Results</h2>
                </div>
                
                {prediction ? (
                  <PredictionResult prediction={prediction} />
                ) : (
                  <div className="text-center py-12">
                    <Info className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500">
                      Configure your truck and submit to see aerodynamic drag predictions
                    </p>
                  </div>
                )}
              </div>

              {/* Information Card */}
              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">About Aerodynamic Drag</h3>
                <div className="space-y-3 text-sm text-gray-600">
                  <p>
                    <strong>CdA (Drag Coefficient × Area):</strong> A measure of aerodynamic drag that combines 
                    the drag coefficient (Cd) with the frontal area (A) of the vehicle.
                  </p>
                  <p>
                    <strong>Cd (Drag Coefficient):</strong> A dimensionless quantity that describes the drag 
                    characteristics of the vehicle shape.
                  </p>
                  <p>
                    <strong>Lower values</strong> indicate better aerodynamic performance and reduced fuel consumption.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App; 