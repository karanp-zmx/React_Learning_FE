import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import AddStudentModel from "@/modals/AddStudentModal";

function Header() {
  const navigate = useNavigate();

  const userRole = localStorage.getItem("Role");
  let role = "USER";

  // Role based styles
  let headerStyle =
    "bg-yellow-300 text-black shadow-md border-b border-yellow-500";
  let welcomeStyle = "bg-yellow-500 text-black";

  if (userRole === "ADMIN") {
    role = "ADMIN";
    headerStyle =
      "bg-gray-900 text-white shadow-lg border-b border-gray-700";
    welcomeStyle = "bg-gray-800 text-white";
  }

  return (
    <header className={`${headerStyle} w-full fixed top-0 left-0 z-50`}>
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 px-6 py-4">

        {/* Logo / Title */}
        <h1 className="text-xl md:text-2xl font-bold tracking-wide">
          HEADER
        </h1>

        {/* Welcome Badge */}
        <div
          className={`${welcomeStyle} rounded-md px-4 py-2 text-sm font-semibold shadow`}
        >
          Welcome, {role}
        </div>

        {/* Logout Button */}
        <Button
          onClick={() => {
            localStorage.removeItem("Token");
            localStorage.removeItem("Role");
            localStorage.removeItem("Status");
            navigate("/");
          }}
          className="bg-red-500 hover:bg-red-600 transition px-4 py-2 rounded-md text-sm font-medium text-white shadow"
        >
          Logout
        </Button>

        {/* Add Student Modal - Only for ADMIN */}
        {userRole === "ADMIN" && <AddStudentModel />}

      </div>
    </header>
  );
}

export default Header;
