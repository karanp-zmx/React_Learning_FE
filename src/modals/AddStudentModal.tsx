import type { ChangeEvent, FormEvent } from "react";
import { useState } from "react";
import CommonModal from "./CommonModal";

import { Button } from "@/components/ui/button";
import { apiFetch } from "@/Services/api/client";

interface StudentForm {
  firstName: string;
  lastName: string;
  rollNumber: string;
  class: string;
  division: string;
  email: string;
  mobileNumber: string;
  address: string;
}

type StudentFormErrors = Partial<Record<keyof StudentForm, string>>;

function AddStudentModel() {
  const [open, setOpen] = useState(false);

  const [form, setForm] = useState<StudentForm>({
    firstName: "",
    lastName: "",
    rollNumber: "",
    class: "",
    division: "",
    email: "",
    mobileNumber: "",
    address: "",
  });

  const [errors, setErrors] = useState<StudentFormErrors>({});

  // ---------------- VALIDATION ----------------
  const validate = () => {
    const newErrors: StudentFormErrors = {};

    if (!form.firstName.trim()) newErrors.firstName = "Required";
    if (!form.lastName.trim()) newErrors.lastName = "Required";
    if (!form.rollNumber.trim()) newErrors.rollNumber = "Required";
    if (!form.class.trim()) newErrors.class = "Required";
    if (!form.division.trim()) newErrors.division = "Required";
    if (!form.address.trim()) newErrors.address = "Required";

    // Email regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      newErrors.email = "Invalid email format";
    }

    // Mobile 10 digit only
    const mobileRegex = /^[0-9]{10}$/;
    if (!mobileRegex.test(form.mobileNumber)) {
      newErrors.mobileNumber = "Mobile must be 10 digits";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ---------------- HANDLE CHANGE ----------------
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    // Only digits for mobile
    if (name === "mobileNumber" && !/^\d*$/.test(value)) return;

    setForm({ ...form, [name]: value });
  };

  // ---------------- SUBMIT ----------------
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      const token = localStorage.getItem("accessToken");

      const res = await apiFetch("/createStudent", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        // Backend error alert
        if (data.errors) {
          alert(Object.values(data.errors).join("\n"));
        } else {
          alert(data.message || "Something went wrong");
        }
        return;
      }

      alert("Student Created Successfully");
    } catch {
      alert("Server Error");
    }
  };

  const isFormValid =
    Object.values(form).every((v) => v.trim() !== "") &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) &&
    /^[0-9]{10}$/.test(form.mobileNumber);

  return (
    <>
      <button onClick={() => setOpen(true)}>Add Student</button>

      <CommonModal
        open={open}
        onClose={() => setOpen(false)}
        title="Add Student"
      >
        <form onSubmit={handleSubmit} className="space-y-3">
          {Object.keys(form).map((key) => (
            <div key={key}>
              <label htmlFor="id">{key}</label>
              <input
                id={key}
                type="text"
                name={key}
                placeholder={key}
                value={form[key as keyof StudentForm]}
                onChange={handleChange}
                className="w-full border p-2 rounded-md"
              />
              {errors[key as keyof StudentForm] && (
                <p className="text-red-500 text-sm">
                  {errors[key as keyof StudentForm]}
                </p>
              )}
            </div>
          ))}

          <Button
            type="submit"
            disabled={!isFormValid}
            className={`w-full py-2 rounded-md text-white ${
              isFormValid
                ? "bg-blue-600 hover:bg-blue-700"
                : "bg-gray-400 cursor-not-allowed"
            }`}
          >
            Submit
          </Button>
        </form>
      </CommonModal>
    </>
  );
}

export default AddStudentModel;