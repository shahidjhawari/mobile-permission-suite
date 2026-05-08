// src/pages/DashboardPage.js
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import api from '../services/api';
import '../styles/Dashboard.css';
import { FiEye, FiEyeOff, FiDownload, FiTrash2 } from 'react-icons/fi';

const DashboardPage = () => {
  const [devices, setDevices] = useState([]);
  const [stats, setStats] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    fetchDevices();
  }, []);

  const fetchDevices = async () => {
    try {
      const response = await api.get('/devices');
      setDevices(response.data.devices);

      // Fetch stats for each device
      response.data.devices.forEach(async (device) => {
        const statsRes = await api.get(`/media/stats/${device.deviceId}`);
        setStats((prev) => ({
          ...prev,
          [device.deviceId]: statsRes.data.stats,
        }));
      });
    } catch (error) {
      console.error('Error fetching devices:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return <div className="loading">Loading devices...</div>;
  }

  return (
    <div className="dashboard">
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Registered Devices</h2>
          <button className="btn btn-primary" onClick={fetchDevices}>
            Refresh
          </button>
        </div>

        {devices.length === 0 ? (
          <p className="text-secondary">No devices registered yet</p>
        ) : (
          <div className="devices-grid">
            {devices.map((device) => (
              <div key={device._id} className="device-card">
                <div className="device-status">
                  <div
                    className={`status-indicator ${
                      device.isOnline ? 'online' : 'offline'
                    }`}
                  />
                  <span>{device.isOnline ? 'Online' : 'Offline'}</span>
                </div>

                <h3 className="device-name">{device.deviceName}</h3>
                <p className="device-model">{device.model}</p>
                <p className="device-info">OS: {device.osVersion}</p>

                <div className="device-permissions">
                  {device.permissions.camera && (
                    <span className="permission-badge">📷</span>
                  )}
                  {device.permissions.microphone && (
                    <span className="permission-badge">🎤</span>
                  )}
                  {device.permissions.gallery && (
                    <span className="permission-badge">🖼️</span>
                  )}
                </div>

                <div className="device-actions">
                  <button className="btn btn-small">View Media</button>
                  <button className="btn btn-small">Control</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;
