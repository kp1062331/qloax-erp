import React, { useState } from 'react';
import { FileUp, X, Check } from 'lucide-react';

const NewLabEntryForm: React.FC<{ onBack: () => void; onAddReport: (report: { id: string; bottle: string; cap: string; tds: number; alkalinity: number; result: string }) => void }> = ({ onBack, onAddReport }) => {
  const [formData, setFormData] = useState({
    batchId: '',
    bottleQuality: '',
    capQuality: '',
    tds: '',
    alkalinity: '',
    reportFile: null as File | null,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData((prevData) => ({ ...prevData, reportFile: e.target.files![0] }));
    }
  };

    const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // For simplicity, let's assume all new entries are "Compliant" for now
    // In a real application, you'd have logic to determine the result
    const newReport = {
      id: formData.batchId,
      bottle: formData.bottleQuality,
      cap: formData.capQuality,
      tds: parseFloat(formData.tds),
      alkalinity: parseFloat(formData.alkalinity),
      result: 'Compliant', // Assuming compliant for new entries
    };
    onAddReport(newReport);
    console.log('Form Data Submitted:', formData);
    // Here you would typically send formData to your backend
    // After submission, you might want to navigate back or show a success message
    onBack(); 
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 p-6 bg-white rounded-3xl shadow-sm border border-gray-100">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-black text-gray-900">New Lab Entry</h2>
          <p className="text-gray-500">Fill in the details for a new QC Lab Report</p>
        </div>
        <button 
          onClick={onBack} 
          className="bg-gray-200 text-gray-700 px-4 py-2 rounded-2xl font-bold flex items-center gap-2 hover:bg-gray-300 transition-colors"
        >
          <X size={20} /> Back to QC Management
        </button>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="batchId" className="block text-sm font-medium text-gray-700 mb-2">Batch ID</label>
          <input
            type="text"
            id="batchId"
            name="batchId"
            value={formData.batchId}
            onChange={handleInputChange}
            className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-red-100 focus:border-red-300 outline-none"
            placeholder="e.g., B2024-100"
            required
          />
        </div>
        <div>
          <label htmlFor="bottleQuality" className="block text-sm font-medium text-gray-700 mb-2">Bottle Quality</label>
          <select
            id="bottleQuality"
            name="bottleQuality"
            value={formData.bottleQuality}
            onChange={handleInputChange}
            className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-red-100 focus:border-red-300 outline-none"
            required
          >
            <option value="">Select...</option>
            <option value="Pass">Pass</option>
            <option value="Fail">Fail</option>
          </select>
        </div>
        <div>
          <label htmlFor="capQuality" className="block text-sm font-medium text-gray-700 mb-2">Cap Quality</label>
          <select
            id="capQuality"
            name="capQuality"
            value={formData.capQuality}
            onChange={handleInputChange}
            className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-red-100 focus:border-red-300 outline-none"
            required
          >
            <option value="">Select...</option>
            <option value="Pass">Pass</option>
            <option value="Fail">Fail</option>
          </select>
        </div>
        <div>
          <label htmlFor="tds" className="block text-sm font-medium text-gray-700 mb-2">TDS (ppm)</label>
          <input
            type="number"
            id="tds"
            name="tds"
            value={formData.tds}
            onChange={handleInputChange}
            className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-red-100 focus:border-red-300 outline-none"
            placeholder="e.g., 120"
            required
          />
        </div>
        <div>
          <label htmlFor="alkalinity" className="block text-sm font-medium text-gray-700 mb-2">Alkalinity (pH)</label>
          <input
            type="number"
            id="alkalinity"
            name="alkalinity"
            value={formData.alkalinity}
            onChange={handleInputChange}
            className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-red-100 focus:border-red-300 outline-none"
            placeholder="e.g., 8.3"
            step="0.1"
            required
          />
        </div>
        <div className="md:col-span-2">
          <label htmlFor="reportFile" className="block text-sm font-medium text-gray-700 mb-2">Lab Report File (PDF/Image)</label>
          <div className="flex items-center space-x-4">
            <label className="flex items-center gap-2 px-4 py-2 bg-red-700 text-white rounded-2xl font-bold cursor-pointer hover:bg-red-800 transition-colors">
              <FileUp size={20} /> Upload File
              <input
                type="file"
                id="reportFile"
                name="reportFile"
                onChange={handleFileChange}
                className="hidden"
                accept=".pdf,.jpg,.jpeg,.png"
              />
            </label>
            {formData.reportFile && (
              <span className="text-sm text-gray-600">{formData.reportFile.name}</span>
            )}
          </div>
        </div>
        <div className="md:col-span-2">
          <button 
            type="submit" 
            className="bg-green-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 shadow-lg shadow-green-100 hover:scale-105 transition-transform"
          >
            <Check size={20} /> Submit Lab Report
          </button>
        </div>
      </form>
    </div>
  );
};

export default NewLabEntryForm;

