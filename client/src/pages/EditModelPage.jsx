/*
  Thanh Phuong Hoang

  Description:
  Edit Model page.

  This page allows agency users to update
  an existing model profile.

  The form is pre-filled using the selected
  model's current information from mock data.

  It also includes client-side validation
  before saving changes.
*/

import { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
/*
  Nahal Kianpour

  Backend API URL from environment variables.
*/
const API_URL = import.meta.env.VITE_API_URL;

export default function EditModelPage() {

  /*
    Thanh Phuong Hoang

    Gets the model ID from the URL
    and allows page redirection.
  */
  const params = useParams();
  const navigate = useNavigate();


/*
  Thanh Phuong Hoang

  Stores editable model data
  fetched from backend API.
*/
const [formData, setFormData] = useState({
  name: '',
  age: '',
  heightCm: '',
  category: '',
  location: '',
  imageUrl: '',
  bio: '',
  availability: 'Available'
});

/*
  Thanh Phuong Hoang

  Fetches existing model data
  from backend API using model ID.
*/
useEffect(function () {

  fetch(`${API_URL}/api/models/${params.id}`, {
    credentials: 'include',
  })
    .then(function (res) {

      if (!res.ok) {
        throw new Error('Failed to fetch model');
      }

      return res.json();
    })
    .then(function (data) {

      setFormData({
        name: data.name || '',
        age: String(data.age || ''),
        heightCm: String(data.heightCm || ''),
        category: data.category || '',
        location: data.location || '',
        imageUrl: data.imageUrl || '',
        bio: data.bio || '',
        availability: data.availability || 'Available'
      });

    })
    .catch(function (err) {
      console.error('Error loading model:', err);
    });

}, [params.id]);

  /*
    Thanh Phuong Hoang

    Stores validation error messages
    for each form field.
  */
  const [errors, setErrors] = useState({});

  /*
    Thanh Phuong Hoang

    Updates form input values when
    the user types in any field.
  */
  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  /*
    Thanh Phuong Hoang

    Checks if required fields are filled.

    Also checks if Age is a number.

    If something is wrong, the correct
    error message is shown under the field.
  */
  function validateForm() {

    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!String(formData.age).trim()) {
      newErrors.age = 'Age is required';
    } else if (isNaN(formData.age)) {
      newErrors.age = 'Age must be numeric';
    }

if (!String(formData.heightCm).trim()) {
  newErrors.heightCm = 'Height is required';
}

if (!formData.category.trim()) {
  newErrors.category = 'Modeling specialty is required';
}

if (!formData.bio.trim()) {
  newErrors.bio = 'Biography is required';
}

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

/*
  Thanh Phuong Hoang

  Updates existing model
  using backend API.
*/
async function handleSubmit(e) {

  e.preventDefault();

  if (!validateForm()) {
    return;
  }

  try {

    const res = await fetch(
      `${API_URL}/api/models/${params.id}`,
      {
        method: 'PUT',

        headers: {
          'Content-Type': 'application/json'
        },

        credentials: 'include',

        body: JSON.stringify(formData)
      }
    );

    const data = await res.json();
    console.log(res.status);
    console.log(data);

    /*
      Thanh Phuong Hoang

      Shows backend validation errors
      if update request fails.
    */
    if (!res.ok) {

      if (data.details && Array.isArray(data.details)) {
        alert(data.details.join(', '));
      } else {
        alert(data.error || 'Failed to update model');
      }

      return;
    }

    /*
      Thanh Phuong Hoang

      Success message shown
      after model update.
    */
    alert('Model updated successfully');

    navigate('/agency/models');

  } catch (err) {

    console.error('Update model error:', err);

    alert('Error connecting to server');
  }
}

  return (
    <main className="min-h-screen bg-gray-100 px-4 py-8">

      <div className="mx-auto max-w-6xl rounded-xl bg-white p-8 shadow-sm">


        <div className="mx-auto max-w-4xl">

          {/* Back button */}
          <Link
            to="/agency/models"
            className="inline-block mb-6"
          >
            ← Back to Models
          </Link>

          {/* Page heading */}
          <h2 className="text-5xl font-bold mb-2">
            Edit Model
          </h2>

          <p className="mb-8 text-gray-600">
            Update model profile information
          </p>

          <form onSubmit={handleSubmit} className="space-y-8">

            {/* 
              Thanh Phuong Hoang

              Main model information section.
            */}
            <div className="rounded-xl border bg-white p-6">
              <h3 className="mb-6 text-xl font-semibold">
                Model Information
              </h3>

              <div className="grid gap-6 md:grid-cols-2">

                {/* Name input */}
                <div>
                  <label className="mb-2 block font-medium">
                    Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full rounded border p-3"
                  />
                  {errors.name && (
                    <p className="mt-1 text-red-500">
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Age input */}
                <div>
                  <label className="mb-2 block font-medium">
                    Age <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                    className="w-full rounded border p-3"
                  />
                  {errors.age && (
                    <p className="mt-1 text-red-500">
                      {errors.age}
                    </p>
                  )}
                </div>

                {/* Height input */}
                <div>
                  <label className="mb-2 block font-medium">
                    Height <span className="text-red-500">*</span>
                  </label>
                <input
                  type="text"
                  name="heightCm"
                  value={formData.heightCm}
                  onChange={handleChange}
                  className="w-full rounded border p-3"
                />
                  {errors.heightCm && (
                    <p className="mt-1 text-red-500">
                      {errors.heightCm}
                    </p>
                  )}
                </div>

                {/* Measurements input */}
                <div>
                  <label className="mb-2 block font-medium">
                    Measurements
                  </label>
                  <input
                    type="text"
                    name="measurements"
                    value={formData.measurements}
                    onChange={handleChange}
                    className="w-full rounded border p-3"
                  />
                </div>

              </div>

              {/* Specialty input */}
              <div className="mt-6">
                <label className="mb-2 block font-medium">
                  Modeling Specialty <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full rounded border p-3"
                />
                {errors.category && (
                  <p className="mt-1 text-red-500">
                    {errors.category}
                  </p>
                )}
              </div>
            </div>

            {/* 
              Thanh Phuong Hoang

              Additional model information section.
            */}
            <div className="rounded-xl border bg-white p-6">

              {/* imageUrl input */}
              <div className="mb-6">
                <label className="mb-2 block font-medium">
                  imageUrl
                </label>
                <input
                  type="text"
                  name="imageUrl"
                  value={formData.imageUrl}
                  onChange={handleChange}
                  className="w-full rounded border p-3"
                />
              </div>

              {/* bio input */}
              <div>
                <label className="mb-2 block font-medium">
                  bio <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="bio"
                  value={formData.bio}
                  onChange={handleChange}
                  rows="4"
                  className="w-full rounded border p-3"
                />
                {errors.bio && (
                  <p className="mt-1 text-red-500">
                    {errors.bio}
                  </p>
                )}
              </div>

              {/* Action buttons */}
              <div className="mt-8 flex flex-col gap-4 md:flex-row">
                <button
                  type="submit"
                  className="rounded bg-black px-6 py-3 text-white md:min-w-[220px]"
                >
                  Save Changes
                </button>

                <Link
                  to="/agency/models"
                  className="rounded border px-6 py-3 text-center md:min-w-[220px]"
                >
                  Cancel
                </Link>
              </div>

            </div>

          </form>

        </div>

      </div>

    </main>
  );
}