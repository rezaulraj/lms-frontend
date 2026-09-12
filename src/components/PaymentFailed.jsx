import React from "react";
import { XCircle, RefreshCcw, Home, HelpCircle } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";

const PaymentFailed = () => {
  const [searchParams] = useSearchParams();

  const transactionId =
    searchParams.get("tran_id") || searchParams.get("transactionId");

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-lg">
        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
          {/* Top */}
          <div className="bg-red-50 px-6 py-10 text-center">
            <div className="mx-auto w-20 h-20 rounded-full bg-red-100 flex items-center justify-center mb-5">
              <XCircle className="w-11 h-11 text-red-600" />
            </div>

            <h1 className="text-2xl md:text-3xl font-bold text-slate-900">
              Payment Failed
            </h1>

            <p className="text-slate-600 mt-2">
              Unfortunately, we couldn't complete your payment.
            </p>
          </div>

          <div className="p-6 md:p-8">
            {transactionId && (
              <div className="bg-slate-50 rounded-2xl p-5 mb-6">
                <div className="flex items-start justify-between gap-4">
                  <span className="text-sm text-slate-500">Transaction ID</span>

                  <span className="text-sm font-semibold text-slate-900 break-all text-right">
                    {transactionId}
                  </span>
                </div>

                <div className="border-t border-slate-200 my-4" />

                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-500">Status</span>

                  <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-semibold">
                    Failed
                  </span>
                </div>
              </div>
            )}

            <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4 mb-7">
              <div className="flex gap-3">
                <HelpCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />

                <div>
                  <p className="font-medium text-slate-800">
                    Why did my payment fail?
                  </p>

                  <p className="text-sm text-slate-600 mt-1 leading-6">
                    This can happen because of insufficient balance, bank
                    restrictions, incorrect payment details, or a temporary
                    payment gateway issue.
                  </p>
                </div>
              </div>
            </div>

            <Link
              to="/checkout"
              className="flex items-center justify-center gap-2 w-full h-12 rounded-xl bg-slate-900 text-white font-medium hover:bg-slate-800 transition"
            >
              <RefreshCcw className="w-4 h-4" />
              Try Payment Again
            </Link>

            <Link
              to="/"
              className="flex items-center justify-center gap-2 w-full h-12 mt-3 rounded-xl border border-slate-200 text-slate-700 font-medium hover:bg-slate-50 transition"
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

export default PaymentFailed;
