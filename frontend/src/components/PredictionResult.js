import React from 'react';
import { TrendingDown, Target, Info } from 'lucide-react';

const PredictionResult = ({ prediction }) => {
  const { cda_prediction, cd_prediction, message } = prediction;

  // Define performance categories based on CdA values
  const getPerformanceCategory = (cda) => {
    if (cda < 4.0) return { category: 'Excellent', color: 'text-green-600', bgColor: 'bg-green-50', borderColor: 'border-green-200' };
    if (cda < 5.0) return { category: 'Good', color: 'text-blue-600', bgColor: 'bg-blue-50', borderColor: 'border-blue-200' };
    if (cda < 6.0) return { category: 'Average', color: 'text-yellow-600', bgColor: 'bg-yellow-50', borderColor: 'border-yellow-200' };
    return { category: 'Poor', color: 'text-red-600', bgColor: 'bg-red-50', borderColor: 'border-red-200' };
  };

  const performance = getPerformanceCategory(cda_prediction);

  return (
    <div className="space-y-6">
      {/* Main Prediction Display */}
      <div className={`${performance.bgColor} ${performance.borderColor} border rounded-lg p-6`}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Prediction Results</h3>
          <div className={`px-3 py-1 rounded-full text-sm font-medium ${performance.color} ${performance.bgColor}`}>
            {performance.category}
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* CdA Prediction */}
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <Target className="h-5 w-5 text-primary-600" />
              <span className="text-sm font-medium text-gray-600">CdA (Drag Coefficient × Area)</span>
            </div>
            <div className="text-3xl font-bold text-gray-900">
              {cda_prediction.toFixed(3)}
            </div>
            <div className="text-sm text-gray-500">m²</div>
          </div>

          {/* Cd Prediction */}
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <TrendingDown className="h-5 w-5 text-primary-600" />
              <span className="text-sm font-medium text-gray-600">Cd (Drag Coefficient)</span>
            </div>
            <div className="text-3xl font-bold text-gray-900">
              {cd_prediction.toFixed(4)}
            </div>
            <div className="text-sm text-gray-500">dimensionless</div>
          </div>
        </div>
      </div>

      {/* Performance Analysis */}
      <div className="bg-white border border-gray-200 rounded-lg p-4">
        <h4 className="text-md font-semibold text-gray-900 mb-3 flex items-center space-x-2">
          <Info className="h-4 w-4 text-gray-600" />
          <span>Performance Analysis</span>
        </h4>
        
        <div className="space-y-3 text-sm">
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Performance Category:</span>
            <span className={`font-medium ${performance.color}`}>{performance.category}</span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Frontal Area (A):</span>
            <span className="font-medium">10.38 m²</span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Calculation:</span>
            <span className="font-medium">Cd = CdA ÷ A</span>
          </div>
        </div>
      </div>

      {/* Recommendations */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h4 className="text-md font-semibold text-blue-900 mb-3">Recommendations</h4>
        <div className="space-y-2 text-sm text-blue-800">
          {cda_prediction > 5.5 && (
            <p>• Consider adding aerodynamic fairings and side extenders to reduce drag</p>
          )}
          {cda_prediction > 5.0 && (
            <p>• Wheel covers and close-outs can significantly improve aerodynamic performance</p>
          )}
          {cda_prediction < 4.5 && (
            <p>• Excellent aerodynamic configuration! This setup should provide good fuel efficiency</p>
          )}
          <p>• Lower CdA values indicate better fuel efficiency and reduced operating costs</p>
        </div>
      </div>

      {/* Status Message */}
      {message && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-sm text-green-800">{message}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default PredictionResult; 