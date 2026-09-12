import React from "react";
import { Ban, ArrowLeft, Home } from "lucide-react";
import { Link } from "react-router-dom";

const PaymentCancelled = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-lg">
        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
          <div className="bg-amber-50 px-6 py-10 text-center">
            <div className="mx-auto w-20 h-20 rounded-full bg-amber-100 flex items-center justify-center mb-5">
              <Ban className="w-11 h-11 text-amber-600" />
            </div>

            <h1 className="text-2xl md:text-3xl font-bold text-slate-900">
              Payment Cancelled
            </h1>

            <p className="text-slate-600 mt-2">
              Your payment was cancelled before it was completed.
            </p>
          </div>

          <div className="p-6 md:p-8">
            <div className="bg-slate-50 rounded-2xl p-5 mb-7">
              <p className="text-sm text-slate-600 leading-6 text-center">
                No payment has been completed for this transaction. You can
                return to checkout and try again whenever you're ready.
              </p>
            </div>

            <Link
              to="/checkout"
              className="w-full h-12 rounded-xl bg-slate-900 text-white flex items-center justify-center gap-2 font-medium hover:bg-slate-800 transition"
            >
              <ArrowLeft className="w-4 h-4" />
              Return to Checkout
            </Link>

            <Link
              to="/"
              className="w-full h-12 mt-3 rounded-xl border border-slate-200 text-slate-700 flex items-center justify-center gap-2 font-medium hover:bg-slate-50 transition"
            >
              <Home className="w-4 h-4" />
              Back to Home
            </Link>
          </div>
        </div>

        <p className="text-center text-xs text-slate-400 mt-5">
          Secure payment processed by SSLCommerz
        </p>
      </div>
    </div>
  );
};

export default PaymentCancelled;
