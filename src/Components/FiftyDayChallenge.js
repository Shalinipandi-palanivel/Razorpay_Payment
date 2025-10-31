import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import * as Yup from "yup";
import "bootstrap/dist/css/bootstrap.min.css";
import "../Stylesheet/FiftyDayChallenge.css";
import win from "../Assets/win.png";
import { ReactTyped } from "react-typed";

const FiftyDayChallenge = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ name: "", mobile: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const amount = 250;
  const planCode = "PLA202509D128";
  const planName = "50 Days Challenge";

  // Yup validation schema
  const schema = Yup.object({
    name: Yup.string()
      .min(2, "Name must be at least 2 characters")
      .required("Name is required"),
    mobile: Yup.string()
      .matches(/^[0-9]{10}$/, "Enter a valid 10-digit mobile number")
      .required("Mobile number is required"),
  });

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    try {
      await schema.validate(formData, { abortEarly: false });
      setLoading(true);

      const postData = {
        userName: formData.name,
        userMobile: formData.mobile,
        userEmail: "-", // placeholder since email isn’t required
        Organization: "vidhvaa",
        amount: amount * 100,
        planCode,
        planName,
        currency: "INR",
        couponCode: "",
      };

      const response = await fetch("https://node.vidhvaa.co.in/api/razorpay", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization:
            "Bearer cFRkdU1CYUhrRWZmUnZ5KmRDbGRoTFpVMklrNzVW6578a920b0ac2",
        },
        body: JSON.stringify(postData),
      });

      const result = await response.json();
      setLoading(false);

      if (result.Status && result.Data?.id) {
        navigate("/Program_Razorpay", {
          state: {
            orderId: result.Data.id,
            currency: result.Data.currency,
            amount: result.Data.amount,
            userDetails: postData,
          },
        });
      } else if (
        result.Message === "You already paid this plan" &&
        result.status === false
      ) {
        alert("You already paid for this plan. Redirecting to app...");
        setTimeout(() => {
          window.location.href =
            "https://play.google.com/store/apps/details?id=com.nbmedu.classmate";
        }, 3000);
      } else {
        alert(result.Message || "Payment initiation failed.");
      }
    } catch (err) {
      if (err.name === "ValidationError") {
        const fieldErrors = {};
        err.inner.forEach((e) => (fieldErrors[e.path] = e.message));
        setErrors(fieldErrors);
      } else {
        alert("Something went wrong. Please try again.");
      }
      setLoading(false);
    }
  };

  return (
    <div className="challenge-container position-relative d-flex justify-content-center">
      <div className="container pt-5">
        <div className="row align-items-center pay-container mb-5">
          {/* Left Section */}
          <div className="col-lg-6 text-center text-lg-start mb-4">
            <h1 className="challenge-title">
              START YOUR 50-DAY  CHALLENGE TODAY!
            </h1>
            <p className="mt-3 fs-2 text-dark phrase">
              A small effort can bring big rewards. <br />
              Register now for{" "}
              <ReactTyped className="highlighted-text fw-bold" strings = {["just ₹250"]} typeSpeed = {60} backSpeed = {40} loop/> <br />
              limited slots only!
            </p>
          </div>

          {/* Right Section (Form) */}
          <div className="col-lg-5 offset-lg-1">
            <div className="form-card p-4">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label fs-5 fw-bold">Name*</label>
                  <input
                    type="text"
                    name="name"
                    className={`form-control input-field ${
                      errors.name ? "is-invalid" : ""
                    }`}
                    placeholder="Enter your Name"
                    value={formData.name}
                    onChange={handleChange}
                  />
                  {errors.name && (
                    <div className="invalid-feedback">{errors.name}</div>
                  )}
                </div>

                <div className="mb-3">
                  <label className="form-label fs-5 fw-bold">Mobile*</label>
                  <input
                    type="text"
                    name="mobile"
                    className={`form-control input-field ${
                      errors.mobile ? "is-invalid" : ""
                    }`}
                    placeholder="Enter your Mobile Number"
                    value={formData.mobile}
                    onChange={handleChange}
                  />
                  {errors.mobile && (
                    <div className="invalid-feedback">{errors.mobile}</div>
                  )}
                </div>

                <div className="d-flex justify-content-center">
                  <button
                    type="submit"
                    className="btn register-btn w-50 "
                    disabled={loading}
                  >
                    {loading ? "Processing..." : "REGISTER NOW"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Trophy fixed bottom-left */}
      <img src={win} alt="Trophy" className="trophy-img" />
    </div>
  );
};

export default FiftyDayChallenge;
