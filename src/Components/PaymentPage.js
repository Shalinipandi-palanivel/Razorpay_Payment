import React, { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import "../Stylesheet/PaymentPage.css";
import "bootstrap/dist/css/bootstrap.min.css";

const PaymentPage = () => {
  const packages = [
    { name: "30 Days Challenge", price: 150 },
    { name: "50 Days Challenge", price: 250 },
    { name: "90 Days Transformation", price: 400 },
  ];

  const [selectedPackage, setSelectedPackage] = useState(packages[1].name);
  const [amount, setAmount] = useState(packages[1].price);

  const validationSchema = Yup.object({
    name: Yup.string()
      .min(2, "Name must be at least 2 characters")
      .required("Name is required"),
    mobile: Yup.string()
      .matches(/^[0-9]{10}$/, "Enter a valid 10-digit mobile number")
      .required("Mobile number is required"),
  });

  const formik = useFormik({
    initialValues: {
      name: "",
      mobile: "",
    },
    validationSchema,
    onSubmit: (values) => {
      alert(
        `Payment initiated for ${values.name} - ₹${amount} (${selectedPackage})`
      );
    },
  });

  const handlePackageChange = (e) => {
    const selected = packages.find((pkg) => pkg.name === e.target.value);
    setSelectedPackage(selected.name);
    setAmount(selected.price);
  };

  return (
    <div className="payment-container container-fluid">
      <div className="row align-items-center payment-card shadow-lg">
        {/* Left Section */}
        <div className="col-md-6 left-panel text-white d-flex flex-column justify-content-center align-items-center p-5">
          <h2 className="fw-bold text-center mb-3">
            Get Ready for the Challenge!
          </h2>
          {/* <p className="text-center">
            Choose your challenge package and register now to begin your transformation journey.
          </p> */}

          {/* Package Selection */}
          <div className="mt-4 w-75">
            <label className="form-label">Select Package</label>
            <select
              className="form-select"
              onChange={handlePackageChange}
              value={selectedPackage}
            >
              {packages.map((pkg, index) => (
                <option key={index} value={pkg.name}>
                  {pkg.name}
                </option>
              ))}
            </select>
          </div>

          {/* Highlighted Amount Box */}
          <div className="amount-box mt-4">
            <span className="currency">₹</span>
            <span className="price">{amount}</span>
          </div>

          {/* Visa Card Visual */}
          <div className="visa-card mt-5">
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
          <div className="wave-bg">
            <svg viewBox="0 0 1440 320" preserveAspectRatio="none">
              <path
                fill="#ffffff20"
                fillOpacity="1"
                d="M0,224L48,213.3C96,203,192,181,288,154.7C384,128,480,96,576,106.7C672,117,768,171,864,186.7C960,203,1056,181,1152,181.3C1248,181,1344,203,1392,213.3L1440,224L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
              ></path>
            </svg>
          </div>
        </div>

        {/* Right Section */}
        <div className="col-md-6 right-panel p-5">
          <h3 className="fw-bold mb-4 text-center">Vidhvaa Payment Details</h3>
          <form onSubmit={formik.handleSubmit} noValidate>
            <div className="mb-3">
              <label className="form-label">Name</label>
              <input
                type="text"
                name="name"
                className={`form-control ${
                  formik.touched.name && formik.errors.name ? "is-invalid" : ""
                }`}
                placeholder="Enter your name"
                value={formik.values.name}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.name && formik.errors.name && (
                <div className="invalid-feedback">{formik.errors.name}</div>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label">Mobile No</label>
              <input
                type="text"
                name="mobile"
                className={`form-control ${
                  formik.touched.mobile && formik.errors.mobile
                    ? "is-invalid"
                    : ""
                }`}
                placeholder="Enter mobile number"
                value={formik.values.mobile}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.mobile && formik.errors.mobile && (
                <div className="invalid-feedback">{formik.errors.mobile}</div>
              )}
              {/* <small className="text-danger">
                Note: Enter your mobile number for app registration.
              </small> */}
            </div>

            <div className="mb-3">
              <label className="form-label">Package</label>
              <input
                type="text"
                className="form-control"
                value={selectedPackage}
                readOnly
              />
            </div>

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
              disabled={formik.isSubmitting}
            >
              Proceed
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;
