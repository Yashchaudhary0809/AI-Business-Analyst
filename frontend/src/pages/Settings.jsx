import { useEffect, useState } from "react";
import {
  Settings as SettingsIcon,
  Bell,
  RefreshCw,
  Database,
  Save,
  RotateCcw,
  CheckCircle,
} from "lucide-react";

const DEFAULT_SETTINGS = {
  notifications: true,
  autoRefresh: true,
  refreshInterval: "30",
  currency: "INR",
};

function Settings() {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const storedSettings = localStorage.getItem("ai-bi-settings");

    if (storedSettings) {
      try {
        setSettings(JSON.parse(storedSettings));
      } catch {
        setSettings(DEFAULT_SETTINGS);
      }
    }
  }, []);

  const updateSetting = (key, value) => {
    setSettings((previous) => ({
      ...previous,
      [key]: value,
    }));

    setSaved(false);
  };

  const saveSettings = () => {
  localStorage.setItem(
    "ai-bi-settings",
    JSON.stringify(settings)
  );

  window.dispatchEvent(
    new Event("settingsChanged")
  );

  setSaved(true);

  setTimeout(() => {
    setSaved(false);
  }, 3000);
};

  const resetSettings = () => {
  setSettings(DEFAULT_SETTINGS);

  localStorage.setItem(
    "ai-bi-settings",
    JSON.stringify(DEFAULT_SETTINGS)
  );

  window.dispatchEvent(
    new Event("settingsChanged")
  );

  setSaved(true);

  setTimeout(() => {
    setSaved(false);
  }, 3000);
};

  return (
    <div className="max-w-5xl">

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-blue-100 flex items-center justify-center">
            <SettingsIcon
              className="text-blue-600"
              size={23}
            />
          </div>

          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Settings
            </h1>

            <p className="text-gray-500 mt-1">
              Manage your dashboard preferences and application behavior.
            </p>
          </div>
        </div>
      </div>

      {/* Success Message */}
      {saved && (
        <div className="mb-6 flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 px-5 py-4">
          <CheckCircle
            className="text-green-600"
            size={21}
          />

          <div>
            <p className="font-semibold text-green-800">
              Settings saved successfully
            </p>

            <p className="text-sm text-green-700">
              Your preferences have been saved locally.
            </p>
          </div>
        </div>
      )}

      {/* General Settings */}
      <section className="bg-white rounded-2xl shadow-sm border border-gray-200 mb-6">

        <div className="px-6 py-5 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <Database
              className="text-blue-600"
              size={21}
            />

            <div>
              <h2 className="text-lg font-semibold text-gray-800">
                General Settings
              </h2>

              <p className="text-sm text-gray-500">
                Configure how your business dashboard behaves.
              </p>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-6">

          {/* Currency */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h3 className="font-medium text-gray-800">
                Currency
              </h3>

              <p className="text-sm text-gray-500 mt-1">
                Currency used for revenue and financial values.
              </p>
            </div>

            <select
              value={settings.currency}
              onChange={(e) =>
                updateSetting("currency", e.target.value)
              }
              className="w-full sm:w-48 rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="INR">INR (₹)</option>
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="GBP">GBP (£)</option>
            </select>
          </div>

          {/* Notifications */}
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-start gap-3">

              <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center shrink-0">
                <Bell
                  className="text-orange-600"
                  size={19}
                />
              </div>

              <div>
                <h3 className="font-medium text-gray-800">
                  Business Notifications
                </h3>

                <p className="text-sm text-gray-500 mt-1">
                  Receive notifications about important dashboard events.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                updateSetting(
                  "notifications",
                  !settings.notifications
                )
              }
              className={`relative w-12 h-6 rounded-full transition shrink-0 ${
                settings.notifications
                  ? "bg-blue-600"
                  : "bg-gray-300"
              }`}
            >
              <span
                className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition ${
                  settings.notifications
                    ? "left-7"
                    : "left-1"
                }`}
              />
            </button>
          </div>

          {/* Auto Refresh */}
          <div className="flex flex-col gap-5">

            <div className="flex items-center justify-between gap-4">
              <div className="flex items-start gap-3">

                <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center shrink-0">
                  <RefreshCw
                    className="text-green-600"
                    size={19}
                  />
                </div>

                <div>
                  <h3 className="font-medium text-gray-800">
                    Automatic Dashboard Refresh
                  </h3>

                  <p className="text-sm text-gray-500 mt-1">
                    Automatically refresh dashboard data at regular intervals.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  updateSetting(
                    "autoRefresh",
                    !settings.autoRefresh
                  )
                }
                className={`relative w-12 h-6 rounded-full transition shrink-0 ${
                  settings.autoRefresh
                    ? "bg-blue-600"
                    : "bg-gray-300"
                }`}
              >
                <span
                  className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition ${
                    settings.autoRefresh
                      ? "left-7"
                      : "left-1"
                  }`}
                />
              </button>
            </div>

            {/* Refresh Interval */}
            {settings.autoRefresh && (
              <div className="ml-0 sm:ml-13 pl-0 sm:pl-3">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Refresh Interval
                </label>

                <select
                  value={settings.refreshInterval}
                  onChange={(e) =>
                    updateSetting(
                      "refreshInterval",
                      e.target.value
                    )
                  }
                  className="w-full sm:w-48 rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="15">15 seconds</option>
                  <option value="30">30 seconds</option>
                  <option value="60">1 minute</option>
                  <option value="300">5 minutes</option>
                </select>
              </div>
            )}

          </div>

        </div>
      </section>

      {/* Application Information */}
      <section className="bg-white rounded-2xl shadow-sm border border-gray-200 mb-6">

        <div className="px-6 py-5 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-800">
            Application Information
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Current platform configuration.
          </p>
        </div>

        <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-5">

          <div className="rounded-xl bg-gray-50 p-4">
            <p className="text-sm text-gray-500">
              Platform
            </p>

            <p className="font-semibold text-gray-800 mt-1">
              AI Business Intelligence
            </p>
          </div>

          <div className="rounded-xl bg-gray-50 p-4">
            <p className="text-sm text-gray-500">
              Frontend
            </p>

            <p className="font-semibold text-gray-800 mt-1">
              React + Vite
            </p>
          </div>

          <div className="rounded-xl bg-gray-50 p-4">
            <p className="text-sm text-gray-500">
              Backend
            </p>

            <p className="font-semibold text-gray-800 mt-1">
              FastAPI
            </p>
          </div>

          <div className="rounded-xl bg-gray-50 p-4">
            <p className="text-sm text-gray-500">
              Database
            </p>

            <p className="font-semibold text-gray-800 mt-1">
              PostgreSQL
            </p>
          </div>

        </div>
      </section>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row justify-end gap-3 pb-8">

        <button
          type="button"
          onClick={resetSettings}
          className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition"
        >
          <RotateCcw size={18} />
          Reset
        </button>

        <button
          type="button"
          onClick={saveSettings}
          className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
        >
          <Save size={18} />
          Save Settings
        </button>

      </div>

    </div>
  );
}

export default Settings;