import React from 'react';
import { useFormContext } from 'react-hook-form';
import { Loader2, RotateCcw } from 'lucide-react';

const TruckConfigurationForm = ({ onSubmit, loading, featureOptions, onReset }) => {
  const { register, handleSubmit, formState: { errors } } = useFormContext();

  const formSections = [
    {
      title: "Basic Configuration",
      fields: [
        { name: "tractor", label: "Tractor", options: featureOptions.tractor || [] },
        { name: "sleeper_length", label: "Sleeper Length", options: featureOptions['sleeper length'] || [] },
        { name: "hood", label: "Hood", options: featureOptions.hood || [] },
        { name: "bumper", label: "Bumper", options: featureOptions.bumper || [] },
      ]
    },
    {
      title: "Aerodynamic Components",
      fields: [
        { name: "mirrors", label: "Mirrors", options: featureOptions.mirrors || [] },
        { name: "fairings", label: "Fairings", options: featureOptions.fairings || [] },
        { name: "side_extenders", label: "Side Extenders", options: featureOptions['side extenders'] || [] },
        { name: "air_dam", label: "Air Dam", options: featureOptions['air dam'] || [] },
        { name: "turning_vanes", label: "Turning Vanes", options: featureOptions['turning vanes'] || [] },
        { name: "tandem_fairings", label: "Tandem Fairings", options: featureOptions['tandem fairings'] || [] },
        { name: "lower_fairing_extenders", label: "Lower Fairing Extenders", options: featureOptions['lower fairing extenders'] || [] },
      ]
    },
    {
      title: "Wheel & Tire Components",
      fields: [
        { name: "wheel_close_outs", label: "Wheel Close-outs", options: featureOptions['wheel close-outs'] || [] },
        { name: "wheel_covers", label: "Wheel Covers", options: featureOptions['wheel covers'] || [] },
        { name: "fender_flares", label: "Fender Flares", options: featureOptions['fender flares'] || [] },
      ]
    },
    {
      title: "Exhaust & Air Systems",
      fields: [
        { name: "side_of_cab_exhaust", label: "Side of Cab Exhaust", options: featureOptions['side of cab exhaust'] || [] },
        { name: "air_cleaner", label: "Air Cleaner", options: featureOptions['air cleaner'] || [] },
      ]
    },
    {
      title: "Lighting & Accessories",
      fields: [
        { name: "visor", label: "Visor", options: featureOptions.visor || [] },
        { name: "hood_mirrors", label: "Hood Mirrors", options: featureOptions['hood mirrors'] || [] },
        { name: "cab_spot_lamps", label: "Cab Spot Lamps", options: featureOptions['cab spot lamps'] || [] },
        { name: "upper_side_extender_lamps", label: "Upper Side Extender Lamps", options: featureOptions['upper side extender lamps'] || [] },
        { name: "lower_side_extender_lamps", label: "Lower Side Extender Lamps", options: featureOptions['lower side extender lamps'] || [] },
        { name: "beacon_lights", label: "Beacon Lights", options: featureOptions['beacon lights'] || [] },
        { name: "satellite_receiver", label: "Satellite Receiver", options: featureOptions['satellite receiver'] || [] },
      ]
    }
  ];

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {formSections.map((section, sectionIndex) => (
        <div key={sectionIndex} className="form-section">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 border-b border-gray-200 pb-2">
            {section.title}
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {section.fields.map((field) => (
              <div key={field.name} className="form-group">
                <label htmlFor={field.name} className="form-label">
                  {field.label}
                </label>
                <select
                  id={field.name}
                  {...register(field.name, { required: `${field.label} is required` })}
                  className="form-select"
                  disabled={loading}
                >
                  <option value="">Select {field.label}</option>
                  {field.options.map((option, index) => (
                    <option key={index} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                {errors[field.name] && (
                  <p className="text-red-600 text-sm mt-1">
                    {errors[field.name].message}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}

      <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-gray-200">
        <button
          type="submit"
          disabled={loading}
          className="btn-primary flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Predicting...</span>
            </>
          ) : (
            <span>Predict Aerodynamic Drag</span>
          )}
        </button>
        
        <button
          type="button"
          onClick={onReset}
          disabled={loading}
          className="btn-secondary flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <RotateCcw className="h-4 w-4" />
          <span>Reset Form</span>
        </button>
      </div>
    </form>
  );
};

export default TruckConfigurationForm; 