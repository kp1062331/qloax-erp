
import React, { useState, useCallback } from 'react';
import NewLabEntryForm from './NewLabEntryForm';
import { FlaskConical, ClipboardCheck, AlertTriangle, Search, FileUp, X } from 'lucide-react';

const QCManagement: React.FC = () => {
  const [showNewEntryForm, setShowNewEntryForm] = useState(false);
  const [reports, setReports] = useState([
    { id: 'B2024-098', bottle: 'Pass', cap: 'Pass', tds: 120, alkalinity: 8.4, result: 'Compliant' },
    { id: 'B2024-097', bottle: 'Pass', cap: 'Pass', tds: 118, alkalinity: 8.2, result: 'Compliant' },
    { id: 'B2024-096', bottle: 'Pass', cap: 'Pass', tds: 125, alkalinity: 8.5, result: 'Compliant' },
  ]);

  const handleNewEntryClick = () => {
    setShowNewEntryForm(true);
  };

  const handleBackToQCManagement = () => {
    setShowNewEntryForm(false);
  };

  const handleAddReport = useCallback((newReport: { id: string; bottle: string; cap: string; tds: number; alkalinity: number; result: string }) => {
    setReports((prevReports) => [newReport, ...prevReports]);
  }, []);

  const [showPdfViewer, setShowPdfViewer] = useState(false);
  const [pdfUrl, setPdfUrl] = useState<string>('');

  const handleViewPdf = useCallback((url: string) => {
    setPdfUrl(url);
    setShowPdfViewer(true);
  }, []);

  const handleClosePdfViewer = useCallback(() => {
    setShowPdfViewer(false);
    setPdfUrl('');
  }, []);

  if (showNewEntryForm) {
    return <NewLabEntryForm onBack={handleBackToQCManagement} onAddReport={handleAddReport} />;
  }

  if (showPdfViewer) {
    return (
      <div className="fixed inset-0 bg-gray-900 bg-opacity-75 flex items-center justify-center z-50 animate-in fade-in duration-300">
        <div className="bg-white rounded-lg p-4 w-full max-w-4xl h-3/4 flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold">Lab Report</h3>
            <button
              onClick={handleClosePdfViewer}
              className="text-gray-500 hover:text-gray-700"
            >
              <X size={24} />
            </button>
          </div>
          <iframe src={pdfUrl} className="flex-grow border-none rounded-md"></iframe>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-black text-gray-900">QC Lab Report Master</h2>
          <p className="text-gray-500">Audit & Regulatory Compliance Control</p>
        </div>
        <button 
          onClick={handleNewEntryClick}
          className="bg-red-700 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 shadow-lg shadow-red-100 hover:scale-105 transition-transform"
        >
          <FileUp size={20} /> New Lab Entry
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-gray-100 flex items-center gap-4">
          <div className="p-4 bg-green-50 text-green-600 rounded-2xl">
            <ClipboardCheck size={28} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Audit Ready</p>
            <p className="text-xl font-bold">128 Reports</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-gray-100 flex items-center gap-4">
          <div className="p-4 bg-amber-50 text-amber-600 rounded-2xl">
            <FlaskConical size={28} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Pending Tests</p>
            <p className="text-xl font-bold">4 Batches</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-gray-100 flex items-center gap-4">
          <div className="p-4 bg-red-50 text-red-600 rounded-2xl">
            <AlertTriangle size={28} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Quality Alerts</p>
            <p className="text-xl font-bold">None</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-50 flex flex-wrap gap-4 items-center justify-between">
          <h3 className="font-bold text-gray-800">Monthly Audit-Ready View</h3>
          <div className="flex gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input 
                placeholder="Search Batch ID..." 
                className="pl-10 pr-4 py-2 bg-gray-50 border-none rounded-xl text-sm focus:ring-2 ring-red-100 outline-none"
              />
            </div>
            <select className="px-4 py-2 bg-gray-50 border-none rounded-xl text-sm font-medium outline-none">
              <option>October 2024</option>
              <option>September 2024</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 text-xs font-bold text-gray-400 uppercase tracking-widest">
                <th className="px-6 py-4">Batch ID</th>
                <th className="px-6 py-4">Bottle Qty</th>
                <th className="px-6 py-4">Cap Qty</th>
                <th className="px-6 py-4">TDS (ppm)</th>
                <th className="px-6 py-4">Alkalinity</th>
                <th className="px-6 py-4">Result</th>
                <th className="px-6 py-4">Attachment</th>
              </tr>
            </thead>
            <tbody className="text-sm divide-y divide-gray-50">
              {reports.map((row, idx) => (
                <tr key={idx} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-bold text-gray-700">{row.id}</td>
                  <td className="px-6 py-4"><span className="px-2 py-1 bg-green-50 text-green-700 rounded-md text-[10px] font-bold uppercase">{row.bottle}</span></td>
                  <td className="px-6 py-4"><span className="px-2 py-1 bg-green-50 text-green-700 rounded-md text-[10px] font-bold uppercase">{row.cap}</span></td>
                  <td className="px-6 py-4 font-mono">{row.tds}</td>
                  <td className="px-6 py-4 font-mono">{row.alkalinity} pH</td>
                  <td className="px-6 py-4"><span className="text-green-600 font-bold flex items-center gap-1"><ClipboardCheck size={14}/> {row.result}</span></td>
                  <td className="px-6 py-4">
                    <button 
                      onClick={() => handleViewPdf('https://www.qloax.com')}
                      className="text-red-700 hover:underline flex items-center gap-1 font-semibold"
                    >
                      View Report.pdf
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default QCManagement;
