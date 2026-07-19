import { useState, useCallback } from 'react';

export const useComplaintForm = (initialState = {}) => {
  const [formData, setFormData] = useState({
    description: '',
    wasteType: '',
    image: null,
    imagePreview: null,
    location: null,
    voiceNote: null,
    ...initialState,
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateField = useCallback((field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
    // Clear error for this field
    setErrors((prev) => ({
      ...prev,
      [field]: '',
    }));
  }, []);

  const setImage = useCallback((file) => {
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updateField('image', file);
        updateField('imagePreview', reader.result);
      };
      reader.readAsDataURL(file);
    }
  }, [updateField]);

  const validate = useCallback(() => {
    const newErrors = {};
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.wasteType) newErrors.wasteType = 'Waste type is required';
    if (!formData.image) newErrors.image = 'Image is required';
    if (!formData.location) newErrors.location = 'Location is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData]);

  const reset = useCallback(() => {
    setFormData({
      description: '',
      wasteType: '',
      image: null,
      imagePreview: null,
      location: null,
      voiceNote: null,
      ...initialState,
    });
    setErrors({});
  }, [initialState]);

  return {
    formData,
    errors,
    isSubmitting,
    updateField,
    setImage,
    validate,
    reset,
    setIsSubmitting,
  };
};

export const useGeolocation = () => {
  const [location, setLocation] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const getLocation = useCallback(() => {
    setLoading(true);
    if (!navigator.geolocation) {
      setError('Geolocation is not supported');
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
        setError(null);
        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      }
    );
  }, []);

  return { location, error, loading, getLocation };
};
