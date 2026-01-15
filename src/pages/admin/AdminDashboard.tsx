import { useEffect, useState } from "react";
import { usersApi } from "../../utills/axios";
import {
  Card,
  CardContent,
  Button,
  Chip,
  Avatar,
} from "@mui/material";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import DeleteIcon from "@mui/icons-material/Delete";

type User = {
  _id: string;
  email: string;
  role: "USER" | "ADMIN";
};

const AdminDashboard = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      const res = await usersApi.get("/");
      setUsers(res.data.data ?? res.data); // safe
    } catch (err) {
      console.error("Failed to fetch users", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const deleteUser = async (id: string) => {
    if (!window.confirm("Delete this user?")) return;
    await usersApi.delete(`/delete/${id}`);
    fetchUsers();
  };

  const makeAdmin = async (id: string) => {
    await usersApi.patch(`/update/${id}`, { role: "ADMIN" });
    fetchUsers();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-black px-4 py-8">
      <h2 className="text-3xl font-bold text-white text-center mb-10">
        Admin Dashboard
      </h2>

      {loading ? (
        <p className="text-center text-gray-300">Loading users...</p>
      ) : (
        <div className="max-w-4xl mx-auto grid gap-6">
          {users.map((u) => (
            <Card key={u._id} className="bg-white/10 border border-white/20 rounded-2xl">
              <CardContent className="flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <Avatar>{u.email[0].toUpperCase()}</Avatar>
                  <div>
                    <p className="text-white">{u.email}</p>
                    <Chip label={u.role} size="small" />
                  </div>
                </div>

                <div className="flex gap-3">
                  {u.role !== "ADMIN" && (
                    <Button
                      onClick={() => makeAdmin(u._id)}
                      startIcon={<AdminPanelSettingsIcon />}
                      variant="contained"
                    >
                      Make Admin
                    </Button>
                  )}

                  <Button
                    onClick={() => deleteUser(u._id)}
                    startIcon={<DeleteIcon />}
                    color="error"
                    variant="contained"
                  >
                    Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;

// import { useEffect, useState } from "react";
// import api from "../../utills/axios";
// import {
//   Card,
//   CardContent,
//   Button,
//   Chip,
//   Avatar,
// } from "@mui/material";
// import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
// import DeleteIcon from "@mui/icons-material/Delete";

// type User = {
//   _id: string;
//   email: string;
//   role: "USER" | "ADMIN";
// };

// const AdminDashboard = () => {
//   const [users, setUsers] = useState<User[]>([]);
//   const [loading, setLoading] = useState(true);

//   const fetchUsers = async () => {
//     try {
//       const res = await api.get("/users");
//       setUsers(res.data);
//     } catch (err) {
//       console.error("Failed to fetch users", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   const deleteUser = async (id: string) => {
//     if (!window.confirm("Delete this user?")) return;
//     await api.delete(`/users/${id}`);
//     fetchUsers();
//   };

//   const makeAdmin = async (id: string) => {
//     await api.patch(`/users/${id}`, { role: "ADMIN" });
//     fetchUsers();
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-black px-4 py-8">
//       <h2 className="text-3xl font-bold text-white text-center mb-10">
//         Admin Dashboard
//       </h2>

//       {loading ? (
//         <p className="text-center text-gray-300">Loading users...</p>
//       ) : (
//         <div className="max-w-4xl mx-auto grid gap-6">
//           {users.map((u) => (
//             <Card
//               key={u._id}
//               className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl shadow-xl 
//                          transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl"
//             >
//               <CardContent className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                
//                 {/* User Info */}
//                 <div className="flex items-center gap-4">
//                   <Avatar className="bg-gradient-to-r from-indigo-500 to-purple-600">
//                     {u.email.charAt(0).toUpperCase()}
//                   </Avatar>

//                   <div>
//                     <p className="text-black font-semibold">
//                       {u.email}
//                     </p>

//                     <Chip
//                       label={u.role}
//                       size="small"
//                       className={`mt-1 text-black ${
//                         u.role === "ADMIN"
//                           ? "!bg-green-600"
//                           : "!bg-gray-600"
//                       }`}
//                     />
//                   </div>
//                 </div>

//                 {/* Actions */}
//                 <div className="flex gap-3">
//                   {u.role !== "ADMIN" && (
//                     <Button
//                       onClick={() => makeAdmin(u._id)}
//                       startIcon={<AdminPanelSettingsIcon />}
//                       variant="contained"
//                       className="!bg-blue-600 hover:!bg-blue-700 transition"
//                     >
//                       Make Admin
//                     </Button>
//                   )}

//                   <Button
//                     onClick={() => deleteUser(u._id)}
//                     startIcon={<DeleteIcon />}
//                     variant="contained"
//                     className="!bg-red-600 hover:!bg-red-700 transition"
//                   >
//                     Delete
//                   </Button>
//                 </div>
//               </CardContent>
//             </Card>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default AdminDashboard;
