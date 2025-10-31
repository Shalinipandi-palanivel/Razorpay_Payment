import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import * as Yup from "yup";
import "../Stylesheet/PaymentPage.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const PaymentPage1 = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ name: "", mobile: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const amount = 250;
  const planCode = "PLA202509D128";
  const planName = "50 Days Challenge";

  // ✅ Yup validation schema
  const schema = Yup.object({
    name: Yup.string()
      .min(2, "Name must be at least 2 characters")
      .required("Name is required"),
    mobile: Yup.string()
      .matches(/^[0-9]{10}$/, "Enter a valid 10-digit mobile number")
      .required("Mobile number is required"),
  });

  // ✅ Input Change Handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ Form Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    try {
      await schema.validate(formData, { abortEarly: false });

      setLoading(true);

      const postData = {
        userMobile: formData.mobile,
        amount: amount * 100,
        planCode,
        planName,
        currency: "INR",
      };

      const response = await fetch("https://node.vidhvaa.co.in/api/cls-razorpay", {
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
        alert(result.Message || "Payment initiation failed");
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
    <div className="payment-container container-fluid">
      <div className="row align-items-center payment-card shadow-lg">
        {/* Left Section */}
        <div className="col-md-6 left-panel text-white d-flex flex-column justify-content-center align-items-center p-5">
          <h2 className="fw-bold text-center mb-3">Get Ready for the Challenge!</h2>
          <p className="payment-phrase text-center mt-2 mb-1 fw-bold">
            Complete your registration now for just
          </p>

          {/* Amount Box */}
          <div className="amount-box mt-4">
            <span className="currency">₹</span>
            <span className="price">{amount}</span>
          </div>

          {/* Visa Card */}
          <div className="visa-card">
            <div className="chip"></div>
            <div className="card-number">**** **** **** 2568</div>
            <div className="card-footer">
              <span>Vidhvaa Payments</span>
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/0/04/Visa.svg"
                alt="visa"
              />
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="col-md-6 right-panel p-5">
          <h3 className="fw-bold mb-4 text-center">Vidhvaa Payment Details</h3>

          <form onSubmit={handleSubmit} noValidate>
            {/* Name */}
            <div className="mb-3">
              <label className="form-label">Name</label>
              <input
                type="text"
                name="name"
                className={`form-control ${errors.name ? "is-invalid" : ""}`}
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
              />
              {errors.name && <div className="invalid-feedback">{errors.name}</div>}
            </div>

            {/* Mobile */}
            <div className="mb-3">
              <label className="form-label">Mobile No</label>
              <input
                type="text"
                name="mobile"
                className={`form-control ${errors.mobile ? "is-invalid" : ""}`}
                placeholder="Enter mobile number"
                value={formData.mobile}
                onChange={handleChange}
              />
              {errors.mobile && <div className="invalid-feedback">{errors.mobile}</div>}
            </div>

            {/* Package */}
            <div className="mb-3">
              <label className="form-label">Package</label>
              <input
                type="text"
                className="form-control"
                value={planName}
                readOnly
              />
            </div>

            {/* Amount */}
            <div className="mb-4">
              <label className="form-label">Amount</label>
              <input
                type="text"
                className="form-control"
                value={`₹${amount}`}
                readOnly
              />
            </div>

            <button
              type="submit"
              className="w-100 proceed-btn fw-bold fs-4"
              disabled={loading}
              onSubmit={handleSubmit}
            >
              {loading ? "Processing..." : "Proceed"}
            </button>
          </form>

          {/* Social Icons */}
          {/* <div className="social-icons text-center mt-4">
            <a
              href="https://www.facebook.com/TNPSCVidhvaa"
              target="_blank"
              rel="noopener noreferrer"
              className="me-4 text-primary fs-3"
            >
              <i className="bi bi-facebook"></i>
            </a>
            <a
              href="https://www.instagram.com/tnpsc_vidhvaa/?igshid=YmMyMTA2M2Y%3D"
              target="_blank"
              rel="noopener noreferrer"
              className="me-4 text-danger fs-3"
            >
              <i className="bi bi-instagram"></i>
            </a>
            <a
              href="https://api.whatsapp.com/send?phone=919940872879"
              target="_blank"
              rel="noopener noreferrer"
              className="me-4 text-success fs-3"
            >
              <i className="bi bi-whatsapp"></i>
            </a>
            <a
              href="https://www.youtube.com/watch?v=Lrw3XaAYlR0"
              target="_blank"
              rel="noopener noreferrer"
              className="text-danger fs-3"
            >
              <i className="bi bi-youtube"></i>
            </a>
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default PaymentPage1;
