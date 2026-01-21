import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import AdminLayout from "./components/AdminLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import Landing from "./pages/user/Landing";
import PropertyList from "./pages/user/PropertyList";
import PropertyDetail from "./pages/user/PropertyDetail";
import Login from "./pages/user/Login";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminProperties from "./pages/admin/AdminProperties";
import CreateProperty from "./pages/admin/CreateProperty";
import EditProperty from "./pages/admin/EditProperty";
import MyPurchases from "./pages/user/MyPurchases";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Login page without Layout (no Navbar/Footer) */}
        <Route path="/login" element={<Login />} />

        {/* Admin routes with AdminLayout */}
        <Route
          path="/admin/*"
          element={
            <AdminLayout>
              <Routes>
                <Route
                  path="dashboard"
                  element={
                    <ProtectedRoute allowedRoles={["admin"]}>
                      <AdminDashboard />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="properties"
                  element={
                    <ProtectedRoute allowedRoles={["admin"]}>
                      <AdminProperties />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="create-property"
                  element={
                    <ProtectedRoute allowedRoles={["admin"]}>
                      <CreateProperty />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="edit-property/:id"
                  element={
                    <ProtectedRoute allowedRoles={["admin"]}>
                      <EditProperty />
                    </ProtectedRoute>
                  }
                />
              </Routes>
            </AdminLayout>
          }
        />

        {/* User routes with Layout */}
        <Route
          path="/*"
          element={
            <Layout>
              <Routes>
                <Route path="/" element={<Landing />} />
                <Route path="/properties" element={<PropertyList />} />
                <Route path="/properties/:id" element={<PropertyDetail />} />
                <Route
                  path="/my-purchases"
                  element={
                    <ProtectedRoute allowedRoles={["user"]}>
                      <MyPurchases />
                    </ProtectedRoute>
                  }
                />
              </Routes>
            </Layout>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
