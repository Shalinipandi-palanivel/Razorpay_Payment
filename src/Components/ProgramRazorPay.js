import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../Stylesheet/TNTETRazorPay.css";

const ProgramRazorPay = () => {
  const [scriptLoaded, setScriptLoaded] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const orderId = location.state?.orderId;
  const currency = location.state?.currency;
  const amount = location.state?.amount;
  const userDetails = location.state?.userDetails;

  const navigateTopayment = () => {
    navigate("/");
  };

  useEffect(() => {
    if (!orderId || !userDetails) {
      alert("Invalid payment session. Please start again.");
      navigate("/");
      return;
    }

    if (!window.Razorpay) {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => setScriptLoaded(true);
      script.onerror = () => alert("Failed to load Razorpay SDK");
      document.body.appendChild(script);
    } else {
      setScriptLoaded(true);
    }
  }, [orderId, userDetails, navigate]);

  useEffect(() => {
    if (!orderId || !scriptLoaded) return;

    const options = {
      key: "rzp_live_7jKaQkFtxBaDEY",
      amount,
      currency,
      name: "Vidhvaa",
      description: userDetails?.planName || "Payment",
      order_id: orderId,
      handler: async function (response) {
        const { razorpay_payment_id, razorpay_order_id, razorpay_signature } =
          response;

        const paymentVerificationData = {
          order_id: razorpay_order_id,
          payment_id: razorpay_payment_id,
          razorpay_signature,
        };

        try {
          const verifyPaymentResponse = await fetch(
            "https://node.vidhvaa.co.in/api/paymentverify",
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify(paymentVerificationData),
            }
          );

          const verifyData = await verifyPaymentResponse.json();

          if (verifyData.status === "success") {
            alert("Payment successfully verified!");
            navigate("/careermate/ipl-event-2025/ipl-event-payment-status", {
              state: { fromPlaceOrder: true },
            });
          } else {
            window.location.replace(
              "https://play.google.com/store/apps/details?id=com.nbmedu.liveexam"
            );
          }
        } catch (error) {
          console.error("Payment verification failed:", error);
          alert("Something went wrong during payment verification!");
          window.location.replace(
            "https://play.google.com/store/apps/details?id=com.nbmedu.liveexam"
          );
        }
      },
      prefill: {
        name: userDetails?.userName || "",
        email: userDetails?.userEmail || "",
        contact: userDetails?.userMobile || "",
      },
      notes: {
        planCode: userDetails?.planCode || "",
        organization: userDetails?.Organization || "",
      },
      theme: { color: "#f39c12" },
      modal: {
        ondismiss: () => {
          alert("Payment popup closed without completing payment");
        },
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  }, [orderId, amount, currency, userDetails, navigate, scriptLoaded]);

  return (
    <div className="min-vh-100">
      <div>
        <button type="button" onClick={navigateTopayment} className="goBackButton">
          Go Back
        </button>
      </div>
      <div className="container">
        <div
          className="py-2"
          style={{
            backgroundColor: "#000031",
            color: "white",
            borderRadius: "20px",
          }}
        >
          <h2 className="mx-5 text-center">Vidhvaa Payment Page</h2>
        </div>

        <div
          className="my-2"
          style={{ backgroundColor: "silver", borderRadius: "20px" }}
        >
          <div>
            <h5 className="text-dark text-center py-4">
              Redirecting to Razorpay...
            </h5>
          </div>
          <div className="mb-3 px-3">
            <p className="text-center fs-4">Your payment is being processed</p>
            <h4>Important Notice:</h4>
            <ul className="pb-3">
              <li>
                Use the same mobile number & email on the Vidhvaa app as you used here.
              </li>
              <li>
                Successful payments reflect in the Vidhvaa app within 25 minutes.
              </li>
              <li>For payment support, contact 9940872879.</li>
              <li>
                Android App:{" "}
                <a
                  href="https://play.google.com/store/apps/details?id=com.nbmedu.liveexam"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Download Now
                </a>
              </li>
              <li>
                iOS App:{" "}
                <a
                  href="https://apps.apple.com/us/app/vidhvaa-careermate/id6474591990"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Download Now
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgramRazorPay;
