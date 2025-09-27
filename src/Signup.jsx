import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Page.css";

const Signup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    phone: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [isFormValid, setIsFormValid] = useState(false);

  useEffect(() => {
    validateForm();
  }, [formData]);

  const validateForm = () => {
    let tempErrors = {};
    let valid = true;

    if (!formData.name.trim()) {
      tempErrors.name = "Name is required";
      valid = false;
    }

    if (!formData.email.trim()) {
      tempErrors.email = "Email is required";
      valid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Enter a valid email address";
      valid = false;
    }

    if (!formData.address.trim()) {
      tempErrors.address = "Address is required";
      valid = false;
    }

    if (!formData.phone.trim()) {
      tempErrors.phone = "Phone is required";
      valid = false;
    } else if (!/^\d+$/.test(formData.phone)) {
      tempErrors.phone = "Phone number must contain only numbers";
      valid = false;
    } else if (!/^\d{11}$/.test(formData.phone)) {
      tempErrors.phone = "Phone number must be exactly 11 digits";
      valid = false;
    }

    if (!formData.password.trim()) {
      tempErrors.password = "Password is required";
      valid = false;
    } else if (formData.password.length < 8) {
      tempErrors.password = "Password must be at least 8 characters";
      valid = false;
    }

    setErrors(tempErrors);
    setIsFormValid(valid);
    return valid;
  };

  const handleClick = () => {
    if (validateForm()) {
      navigate(
        `/home/${formData.name}/${formData.email}/${formData.address}/${formData.phone}`
      );
    }
  };

  return (
    <div className="signupcontainer">
      <input
        type="text"
        placeholder="Name"
        value={formData.name}
        className={errors.name ? "input-error" : ""}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
      />
      {errors.name && <p className="error-text">{errors.name}</p>}

      <input
        type="text"
        placeholder="Email"
        value={formData.email}
        className={errors.email ? "input-error" : ""}
        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
      />
      {errors.email && <p className="error-text">{errors.email}</p>}

      <input
        type="text"
        placeholder="Address"
        value={formData.address}
        className={errors.address ? "input-error" : ""}
        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
      />
      {errors.address && <p className="error-text">{errors.address}</p>}

      <input
        type="text"
        placeholder="Phone"
        value={formData.phone}
        className={errors.phone ? "input-error" : ""}
        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
      />
      {errors.phone && <p className="error-text">{errors.phone}</p>}

      <input
        type="password"
        placeholder="Password"
        value={formData.password}
        className={errors.password ? "input-error" : ""}
        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
      />
      {errors.password && <p className="error-text">{errors.password}</p>}

      <button onClick={handleClick} disabled={!isFormValid}>
        Sign Up
      </button>
    </div>
  );
};

export default Signup;
