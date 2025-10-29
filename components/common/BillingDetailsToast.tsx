import React from 'react';

const OrderComponent: React.FC = () => {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30 backdrop-blur-sm p-4">
            <div className="w-full max-w-md">
                <div className="bg-white rounded-xl shadow-2xl border-4 border-red-500 overflow-hidden animate-bounce">
                    <div className="bg-red-500 p-4 sm:p-6 flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4">
                        <div className="bg-white text-red-500 rounded-full p-3 shrink-0">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-8 w-8"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                />
                            </svg>
                        </div>
                        <div className="text-white text-center sm:text-left">
                            <h3 className="text-lg sm:text-xl font-bold mb-1">Incomplete Billing Details</h3>
                            <p className="text-xs sm:text-sm opacity-90">Please complete all required billing information before placing your order.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderComponent;