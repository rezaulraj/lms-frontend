import React from "react";
import { CheckCircle2, Home, ReceiptText } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();

  const transactionId =
    searchParams.get("tran_id") || searchParams.get("transactionId");

  const amount = searchParams.get("amount");

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-lg">
        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
          {/* Top */}
          <div className="bg-emerald-50 px-6 py-10 text-center">
            <div className="mx-auto w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center mb-5">
              <CheckCircle2 className="w-11 h-11 text-emerald-600" />
            </div>

            <h1 className="text-2xl md:text-3xl font-bold text-slate-900">
              Payment Successful!
            </h1>

            <p className="text-slate-600 mt-2">
              Thank you. Your payment has been completed successfully.
            </p>
          </div>

          {/* Details */}
          <div className="p-6 md:p-8">
            {(transactionId || amount) && (
              <div className="bg-slate-50 rounded-2xl p-5 space-y-4 mb-7">
                {transactionId && (
                  <div className="flex items-start justify-between gap-5">
                    <span className="text-sm text-slate-500">
                      Transaction ID
                    </span>

                    <span className="text-sm font-semibold text-slate-900 text-right break-all">
                      {transactionId}
                    </span>
                  </div>
                )}

                {amount && (
                  <>
                    <div className="border-t border-slate-200" />

                    <div className="flex items-center justify-between gap-5">
                      <span className="text-sm text-slate-500">
                        Amount Paid
                      </span>

                      <span className="font-bold text-slate-900">
                        ৳{amount}
                      </span>
                    </div>
                  </>
                )}

                <div className="border-t border-slate-200" />

                <div className="flex items-center justify-between gap-5">
                  <span className="text-sm text-slate-500">Payment Status</span>

                  <span className="inline-flex px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-semibold">
                    Paid
                  </span>
                </div>
              </div>
            )}

            <p className="text-sm text-slate-500 text-center mb-7">
              Your payment information has been received. You can now continue
              using our services.
            </p>

            <div className="grid sm:grid-cols-2 gap-3">
              <Link
                to="/"
                className="flex items-center justify-center gap-2 h-12 rounded-xl bg-slate-900 text-white font-medium hover:bg-slate-800 transition"
              >
                <Home className="w-4 h-4" />
                Back to Home
              </Link>

              <Link
                to="/user/add-courses"
                className="flex items-center justify-center gap-2 h-12 rounded-xl border border-slate-200 text-slate-700 font-medium hover:bg-slate-50 transition"
              >
                <ReceiptText className="w-4 h-4" />
                Add New Course
              </Link>
            </div>
          </div>
        </div>

        <p className="text-center text-xs text-slate-400 mt-5">
          Secure payment processed by SSLCommerz
        </p>
      </div>
    </div>
  );
};

export default PaymentSuccess;
