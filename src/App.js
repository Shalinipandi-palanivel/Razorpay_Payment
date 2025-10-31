import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import ProgramRazorPay from "./Components/ProgramRazorPay";
// import PaymentPage from "./Components/PaymentPage";
// import PaymentPage1 from "./Components/PaymentPage1";
import FiftyDayChallenge from "./Components/FiftyDayChallenge";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          {/* <Route path="/" element={<PaymentPage />} /> */}
          {/* <Route path="/" element={<PaymentPage1 />} /> */}
          <Route path="/" element={<FiftyDayChallenge/>} />
          <Route path="/Program_RazorPay" element={<ProgramRazorPay />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
