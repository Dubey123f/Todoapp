import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { usersApi } from "../../utills/axios";

const Profile = () => {
  const { user, logout } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [loading, setLoading] = useState(false);

  const updateProfile = async () => {
    if (!name.trim() || !email.trim()) return;

    try {
      setLoading(true);
      await usersApi.patch("/profile", { name, email });
      alert("Profile updated successfully");
      window.location.reload();
    } catch {
      alert("Profile update failed");
    } finally {
      setLoading(false);
    }
  };

  const deleteAccount = async () => {
    const ok = window.confirm(
      "⚠️ This will deactivate your account and log you out. Continue?"
    );
    if (!ok) return;

    await usersApi.patch("/soft-delete");
    logout();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-black px-4 py-10">
      <div className="max-w-md mx-auto bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-xl">
        <h2 className="text-2xl font-bold text-white mb-6 text-center">
          👤 My Profile
        </h2>

        {/* Name */}
        <div className="mb-4">
          <label className="block text-sm text-gray-300 mb-1">
            Full Name
          </label>
          <input
            className="w-full px-3 py-2 rounded-lg bg-black/30 text-white border border-white/20 outline-none focus:border-blue-500"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
          />
        </div>

        {/* Email */}
        <div className="mb-6">
          <label className="block text-sm text-gray-300 mb-1">
            Email Address
          </label>
          <input
            type="email"
            className="w-full px-3 py-2 rounded-lg bg-black/30 text-white border border-white/20 outline-none focus:border-blue-500"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
          />
        </div>

        <button
          onClick={updateProfile}
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 py-2 rounded-lg text-white font-medium transition"
        >
          {loading ? "Updating..." : "Update Profile"}
        </button>

        <div className="border-t border-white/20 my-6" />

        <div>
          <p className="text-red-400 font-semibold mb-2">
            Danger Zone
          </p>
          <p className="text-xs text-gray-400 mb-3">
            Deactivating your account will log you out and disable access.
          </p>

          <button
            onClick={deleteAccount}
            className="w-full bg-red-600 hover:bg-red-700 py-2 rounded-lg text-white font-medium transition"
          >
            Delete Account
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;

// import { useState } from "react";
// import { useAuth } from "../../context/AuthContext";
// import api from "../../utills/axios";

// const Profile = () => {
//   const { user, logout } = useAuth();
//   const [name, setName] = useState(user?.name || "");
//   const [email, setEmail] = useState(user?.email || "");
//   const [loading, setLoading] = useState(false);

//   const updateProfile = async () => {
//     if (!name.trim() || !email.trim()) return;

//     try {
//       setLoading(true);
//       await api.patch("/users/profile", { name, email });
//       alert("Profile updated successfully");
//       window.location.reload();
//     } catch {
//       alert("Profile update failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const deleteAccount = async () => {
//     const ok = window.confirm(
//       "⚠️ This will deactivate your account and log you out. Continue?"
//     );
//     if (!ok) return;

//     await api.patch("/users/soft-delete");
//     logout();
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-black px-4 py-10">
//       <div className="max-w-md mx-auto bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-xl">
//         <h2 className="text-2xl font-bold text-white mb-6 text-center">
//           👤 My Profile
//         </h2>

//         {/* Name */}
//         <div className="mb-4">
//           <label className="block text-sm text-gray-300 mb-1">
//             Full Name
//           </label>
//           <input
//             className="w-full px-3 py-2 rounded-lg bg-black/30 text-white border border-white/20 outline-none focus:border-blue-500"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             placeholder="Your name"
//           />
//         </div>

//         {/* Email */}
//         <div className="mb-6">
//           <label className="block text-sm text-gray-300 mb-1">
//             Email Address
//           </label>
//           <input
//             type="email"
//             className="w-full px-3 py-2 rounded-lg bg-black/30 text-white border border-white/20 outline-none focus:border-blue-500"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             placeholder="your@email.com"
//           />
//         </div>

//         {/* Update Button */}
//         <button
//           onClick={updateProfile}
//           disabled={loading}
//           className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 py-2 rounded-lg text-white font-medium transition"
//         >
//           {loading ? "Updating..." : "Update Profile"}
//         </button>

//         {/* Divider */}
//         <div className="border-t border-white/20 my-6" />

//         {/* Danger Zone */}
//         <div>
//           <p className="text-red-400 font-semibold mb-2">
//             Danger Zone
//           </p>
//           <p className="text-xs text-gray-400 mb-3">
//             Deactivating your account will log you out and disable access.
//           </p>

//           <button
//             onClick={deleteAccount}
//             className="w-full bg-red-600 hover:bg-red-700 py-2 rounded-lg text-white font-medium transition"
//           >
//             Delete Account
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Profile;
