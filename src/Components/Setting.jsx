import { Bell, Lock, User, Moon, Globe } from "lucide-react";
import { useState } from "react";

export default function AltSettingsPage() {

    const [error, seterror] = useState();

    const ErrorShow = (e) =>
    {
        e.preventDefault();
        seterror("This function is not Working.......");
        setTimeout(() => {
            seterror("");
        }, 3000);
    }
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">User Preferences</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Account Settings */}
          <section className="bg-white shadow rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <User className="w-5 h-5 text-blue-500" />
              <h2 className="text-lg text-black font-bold">Account Settings</h2>
            </div>
            <form className="grid gap-4">
              <input type="text" placeholder="Username" className="border rounded px-4 py-2 text-black font-semibold" />
              <input type="email" placeholder="Email" className="border rounded px-4 py-2 text-black font-semibold" />
              <p className="flex justify-center text-red-500">{error}</p>
              <button type="submit" onClick={ErrorShow}  className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700">
                Update Account
              </button>
            </form>
          </section>

          {/* Theme Settings */}
          <section className="bg-white shadow rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <Moon className="w-5 h-5 text-purple-500" />
              <h2 className="text-lg text-black font-bold">Theme</h2>
            </div>
            <div className="flex gap-4">
              <button className="bg-gray-200 text-gray-800 px-4 py-2 rounded hover:bg-gray-300">
                Light
              </button>
              <button className="bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-700">
                Dark
              </button>
            </div>
          </section>

          {/* Language Settings */}
          <section className="bg-white shadow rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <Globe className="w-5 h-5 text-green-500" />
              <h2 className="text-lg text-black font-bold">Language</h2>
            </div>
            <select className="border rounded text-black font-boldpx-4 py-2 w-full">
              <option className="text-black font-semibold">English</option>
              <option className="text-black font-semibold">Hindi</option>
              <option className="text-black font-semibold">Spanish</option>
              <option className="text-black font-semibold">French</option>
            </select>
          </section>

          {/* Security Settings */}
          <section className="bg-white shadow rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <Lock className="w-5 h-5 text-red-500" />
              <h2 className="text-lg text-black font-bold">Security</h2>
            </div>
            <form className="grid gap-4">
              <input type="password" placeholder="Current Password" className="border text-black font-bold  rounded px-4 py-2" />
              <input type="password" placeholder="New Password" className="border text-black font-bold rounded px-4 py-2" />
              <p className="flex justify-center text-red-500">{error}</p>
              <button type="submit" onClick={ErrorShow} className="bg-red-600 text-white text-black font-bold py-2 px-4 rounded hover:bg-red-700">
                Change Password
              </button>
            </form>
          </section>

          {/* Notification Settings */}
          <section className="bg-white shadow rounded-2xl p-6 col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <Bell className="w-5 h-5 text-yellow-500" />
              <h2 className="text-lg text-black font-bold">Notifications</h2>
            </div>
            <div className="space-y-3">
              <label className="flex items-center gap-2 text-black font-semibold">
                <input type="checkbox" defaultChecked />
                Email Notifications
              </label>
              <label className="flex items-center gap-2 text-black font-semibold">
                <input type="checkbox" />
                SMS Alerts
              </label>
              <label className="flex items-center gap-2 text-black font-semibold ">
                <input type="checkbox" defaultChecked />
                Push Notifications
              </label>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
