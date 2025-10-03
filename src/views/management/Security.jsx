
import { ShieldCheck, AlertTriangle, Lock, UserCheck } from "lucide-react";
import { Layout } from "../../components/Layout";
import { useState } from "react";


const Security = () => {
  const [role, setRole] = useState("Member"); // dynamic role
  const [alerts, setAlerts] = useState([
    { id: 1, type: "warning", message: "Unusual login detected from new device." },
    { id: 2, type: "info", message: "Password updated successfully." },
  ]);

  const roles = ["Admin", "Trainer", "Member"];

  return (
    <Layout>
        <div className="p-6 bg-gray-100 min-h-screen">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-2xl p-6">
        {/* Header */}
        <div className="flex items-center gap-3 border-b pb-4 mb-6">
          <ShieldCheck className="text-green-600 w-8 h-8" />
          <h2 className="text-2xl font-bold text-gray-800">Security Management</h2>
        </div>

        {/* Role Selection */}
        <div className="mb-6">
          <label className="block mb-2 font-semibold text-gray-700">
            Current User Role
          </label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full border rounded-lg px-3 py-2"
          >
            {roles.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>

        {/* Dynamic Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Security Features */}
          <div className="bg-gray-50 p-4 rounded-xl shadow-sm">
            <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
              <Lock className="text-blue-600" /> Security Features
            </h3>
            <ul className="space-y-2 text-gray-700">
              <li>✅ Encrypted Login</li>
              <li>✅ Role-based Access ({role})</li>
              <li>✅ Two-factor Authentication</li>
              <li>✅ Activity Monitoring</li>
            </ul>
          </div>

          {/* Recent Alerts */}
          <div className="bg-gray-50 p-4 rounded-xl shadow-sm">
            <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
              <AlertTriangle className="text-yellow-500" /> Recent Alerts
            </h3>
            <ul className="space-y-3">
              {alerts.length > 0 ? (
                alerts.map((alert) => (
                  <li
                    key={alert.id}
                    className={`p-3 rounded-lg flex items-center gap-3 ${
                      alert.type === "warning"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    <UserCheck className="w-5 h-5" />
                    {alert.message}
                  </li>
                ))
              ) : (
                <p className="text-gray-500">No alerts available.</p>
              )}
            </ul>
          </div>
        </div>
      </div>
    </div>
    </Layout>
  );
};

export default Security;
