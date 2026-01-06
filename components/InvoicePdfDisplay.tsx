import React from 'react';

interface InvoicePdfDisplayProps {
  invoiceData: {
    selectedCustomer: string;
    items: { productId: string; quantity: number }[];
    subtotal: number;
    cgst: number;
    sgst: number;
    total: number;
    editableGstRate: number;
  };
  onBack: () => void;
}

const InvoicePdfDisplay: React.FC<InvoicePdfDisplayProps> = ({ invoiceData, onBack }) => {
  if (!invoiceData) {
    return (
      <div className="p-8 text-center text-gray-500">
        No invoice data to display.
        <button onClick={onBack} className="mt-4 px-6 py-3 bg-red-700 text-white rounded-xl font-bold">
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-2xl font-bold flex items-center gap-2">Invoice PDF Preview</h3>
        <button onClick={onBack} className="px-6 py-3 bg-red-700 text-white rounded-xl font-bold">
          Close Preview
        </button>
      </div>

      <div className="space-y-4">
        <p><strong>Customer:</strong> {invoiceData.selectedCustomer || 'N/A'}</p>
        <p><strong>GST Rate:</strong> {(invoiceData.editableGstRate * 100).toFixed(2)}%</p>

        <h4 className="text-lg font-bold mt-6 mb-3">Items:</h4>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border border-gray-200 rounded-lg">
            <thead>
              <tr className="bg-gray-100 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                <th className="py-3 px-4 border-b">Product / SKU</th>
                <th className="py-3 px-4 border-b text-right">Qty</th>
                <th className="py-3 px-4 border-b text-right">Price</th>
                <th className="py-3 px-4 border-b text-right">Total</th>
              </tr>
            </thead>
            <tbody>
              {invoiceData.items.map((item, idx) => (
                <tr key={idx} className="hover:bg-gray-50">
                  <td className="py-3 px-4 border-b text-sm">{item.productId}</td>
                  <td className="py-3 px-4 border-b text-sm text-right">{item.quantity}</td>
                  <td className="py-3 px-4 border-b text-sm text-right">₹XXX.XX</td> {/* Placeholder for price */}
                  <td className="py-3 px-4 border-b text-sm text-right">₹YYY.YY</td> {/* Placeholder for total */}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 pt-4 border-t border-gray-200 space-y-2 text-right">
          <p>Subtotal: <span className="font-mono">₹{invoiceData.subtotal.toFixed(2)}</span></p>
          <p>CGST: <span className="font-mono">₹{invoiceData.cgst.toFixed(2)}</span></p>
          <p>SGST: <span className="font-mono">₹{invoiceData.sgst.toFixed(2)}</span></p>
          <p className="text-xl font-bold mt-4">Grand Total: <span className="font-mono">₹{invoiceData.total.toFixed(2)}</span></p>
        </div>
      </div>
    </div>
  );
};

export default InvoicePdfDisplay;

