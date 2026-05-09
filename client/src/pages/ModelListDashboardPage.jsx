/*
  Thanh Phuong Hoang

  Description:
  Agency-side Model List Dashboard.

  This page allows agency users to view
  all registered models in a table layout.

  It also provides navigation to Add Model
  and Edit Model pages.

  This page follows the proposed Assignment 1 wireframe design.
*/

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

// Keyla Paguaga
// Added confirmation modal and notification components
import ConfirmModal from '../components/ConfirmModal';
import Notification from '../components/Notification';

// Nahal Kianpour (3124767)
// Using environment variable so API URL is not hardcoded
const API_URL = import.meta.env.VITE_API_URL;

export default function ModelListDashboardPage() {

  /*
    Nahal Kianpour

    Stores models fetched from backend
    instead of using mock data.
  */
  const [modelList, setModelList] = useState([]);

  /*
    Keyla Paguaga

    State for delete confirmation modal
    and notification feedback.
  */
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [targetModelId, setTargetModelId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const [notif, setNotif] = useState({
    visible: false,
    type: 'success',
    message: '',
  });

  /*
    Nahal Kianpour

    Fetch all models from backend API
    when dashboard page loads.

    This ensures dashboard shows real data
    instead of static mock data.
  */
  useEffect(function () {
    fetch(`${API_URL}/api/models`, {
      credentials: 'include',
    })
      .then(function (res) {
        if (!res.ok) {
          throw new Error('Failed to fetch models');
        }

        return res.json();
      })
      .then(function (data) {
        console.log('Dashboard models:', data);
        setModelList(data);
      })
      .catch(function (err) {
        console.error('Error loading dashboard models:', err);

        setNotif({
          visible: true,
          type: 'error',
          message: 'Failed to load models',
        });
      });
  }, []);

  /*
    Keyla Paguaga

    Opens confirmation modal
    before deleting a model.
  */
  function handleDeleteClick(id) {
    setTargetModelId(id);
    setConfirmOpen(true);
  }

  /*
    Keyla Paguaga

    Sends DELETE request to backend API
    and updates dashboard list after deletion.
  */
  async function confirmDelete() {
    if (!targetModelId) return;

    setDeleting(true);

    try {
      const res = await fetch(
        `${API_URL}/api/models/${targetModelId}`,
        {
          method: 'DELETE',
          credentials: 'include',
        }
      );

      if (!res.ok) {
        throw new Error('Failed to delete model');
      }

      // Remove deleted model from UI
      setModelList(function (prev) {
        return prev.filter(function (m) {
          return m.id !== targetModelId;
        });
      });

      setNotif({
        visible: true,
        type: 'success',
        message: 'Model deleted successfully',
      });

    } catch (err) {
      console.error('Delete error:', err);

      setNotif({
        visible: true,
        type: 'error',
        message: 'Failed to delete model',
      });

    } finally {
      setDeleting(false);
      setConfirmOpen(false);
      setTargetModelId(null);
    }
  }

  /*
    Keyla Paguaga

    Closes delete confirmation modal.
  */
  function cancelDelete() {
    setConfirmOpen(false);
    setTargetModelId(null);
  }

  return (
    <main
      className="min-h-screen px-4 py-8 font-body"
      style={{
        /*
          Thanh Phuong Hoang

          Background gradient styling
          to match the dark modern theme.
        */
        background:
          'linear-gradient(135deg, rgba(45,45,45,0.96), rgba(60,60,60,0.92), rgba(249,123,107,0.08))',

        backdropFilter: 'blur(10px)',
      }}
    >

      {/*
        Thanh Phuong Hoang

        Main page container with rounded corners,
        shadow, and glassmorphism effect.
      */}
      <div className="mx-auto max-w-6xl rounded-3xl bg-[rgba(255,255,255,0.90)] p-10 shadow-2xl backdrop-blur-xl">

        {/*
          Thanh Phuong Hoang

          Page heading section with title
          and Add Model button.
        */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">

          <div>
            <h2 className="mb-2 font-heading text-4xl text-primary">
              Model List
            </h2>

            <p className="text-gray-600">
              Manage all registered models
            </p>
          </div>

          {/* Button to navigate to Add Model page */}
          <Link
            to="/agency/models/add"
            className="rounded-xl bg-accent px-5 py-3 text-white shadow-md hover:opacity-90"
          >
            + Add Model
          </Link>

        </div>

        {/*
          Thanh Phuong Hoang

          Table section showing all model records.
        */}
        <div className="overflow-x-auto rounded-2xl bg-white p-6 shadow-lg border border-gray-200">

          {/* Shows total number of models */}
          <div className="mb-6 flex items-center justify-between">
            <h3 className="text-xl font-semibold text-primary">
              All Models ({modelList.length})
            </h3>
          </div>

          {/* Desktop table */}
          <div className="hidden md:block">

            <table className="w-full border-collapse">

              {/* Table headings */}
              <thead>
                <tr className="border-b border-gray-300 text-left text-primary">
                  <th className="pb-4 pr-4">Photo</th>
                  <th className="pb-4 pr-4">Name</th>
                  <th className="pb-4 pr-4">Age</th>
                  <th className="pb-4 pr-4">Height</th>
                  <th className="pb-4 pr-4">Specialty</th>
                  <th className="pb-4 pr-4">Actions</th>
                </tr>
              </thead>

              <tbody>

                {/*
                  Thanh Phuong Hoang

                  Loops through the models array
                  and creates one row per model.
                */}
                {modelList.map(function (model) {

                  return (
                    <tr
                      key={model._id}
                      className="border-b border-gray-200 last:border-b-0 hover:bg-gray-50"
                    >

                      {/* Model image or placeholder */}
                      <td className="py-5 pr-4">

                        {model.imageUrl ? (
                          <img
                            src={model.imageUrl}
                            alt={model.name}
                            className="h-16 w-16 rounded-xl object-cover"
                          />
                        ) : (
                          <div className="h-16 w-16 rounded-xl bg-gray-200"></div>
                        )}

                      </td>

                      {/* Model name */}
                      <td className="py-5 pr-4 font-medium text-primary">
                        {model.name}
                      </td>

                      {/* Model age */}
                      <td className="py-5 pr-4">
                        {model.age}
                      </td>

                      {/* Model height */}
                      <td className="py-5 pr-4">
                        {model.heightCm} cm
                      </td>

                      {/* Model category */}
                      <td className="py-5 pr-4">
                        {model.category}
                      </td>

                      {/* Action buttons */}
                      <td className="py-5 pr-4">

                        <div className="flex flex-wrap gap-2">

                          <Link
                            to={'/agency/models/edit/' + model._id}
                            className="inline-block rounded-xl border border-primary px-4 py-2 text-primary hover:bg-primary hover:text-white"
                          >
                            Edit
                          </Link>

                          <button
                            onClick={() => handleDeleteClick(model._id)}
                            className="inline-block rounded-xl bg-red-500 px-4 py-2 text-white hover:opacity-90"
                          >
                            Delete
                          </button>

                        </div>

                      </td>

                    </tr>
                  );
                })}

              </tbody>

            </table>

          </div>

          {/* Mobile responsive cards */}
          <div className="grid gap-4 md:hidden">

            {modelList.map(function (model) {

              return (
                <div
                  key={model._id}
                  className="flex items-center gap-4 rounded-lg border p-3"
                >

                  <div className="h-16 w-16 flex-shrink-0">

                    {model.imageUrl ? (
                      <img
                        src={model.imageUrl}
                        alt={model.name}
                        className="h-16 w-16 rounded-lg object-cover"
                      />
                    ) : (
                      <div className="h-16 w-16 rounded-lg bg-gray-200"></div>
                    )}

                  </div>

                  <div className="flex flex-1 flex-col">

                    <div className="flex items-center justify-between">

                      <div className="font-medium text-primary">
                        {model.name}
                      </div>

                      <div className="text-sm text-gray-600">
                        {model.heightCm} cm
                      </div>

                    </div>

                    <div className="mt-1 text-sm text-gray-600">
                      Age: {model.age} • {model.category}
                    </div>

                  </div>

                  <div className="flex flex-col gap-2">

                    <Link
                      to={'/agency/models/edit/' + model._id}
                      className="rounded-md border px-3 py-1 text-sm text-primary"
                    >
                      Edit
                    </Link>

                    <button
                      onClick={() => handleDeleteClick(model._id)}
                      className="rounded-md bg-red-500 px-3 py-1 text-sm text-white"
                    >
                      Delete
                    </button>

                  </div>

                </div>
              );
            })}

          </div>

        </div>

        {/* Keyla Paguaga */}
        {/* Delete confirmation modal */}
        <ConfirmModal
          open={confirmOpen}
          title="Delete model"
          message="This action cannot be undone. Are you sure you want to permanently delete this model?"
          onConfirm={confirmDelete}
          onCancel={cancelDelete}
          loading={deleting}
        />

        {/* Keyla Paguaga */}
        {/* Success/error notification */}
        <Notification
          visible={notif.visible}
          type={notif.type}
          message={notif.message}
          onClose={() =>
            setNotif({
              ...notif,
              visible: false,
            })
          }
        />

      </div>

    </main>
  );
}