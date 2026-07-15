import React, { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import EmailOutput from './components/EmailOutput';

function App() {
  const [prompt, setPrompt] = useState('');
  const [tone, setTone] = useState('Formal');
  const [email, setEmail] = useState(null);
  const [loading, setLoading] = useState(false);

  const generateEmail = async () => {
    if (!prompt.trim()) return toast.error("Please enter a prompt!");

    setLoading(true);
    try {
      const apiBaseUrl = process.env.REACT_APP_API_URL || '';
      const res = await fetch(`${apiBaseUrl}/generate-email`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, tone }),
      });

      const data = await res.json();
      if (res.ok) {
        setEmail(data);
        toast.success("Email generated successfully!");
      } else {
        toast.error(data.error || "Something went wrong");
      }
    } catch (err) {
      toast.error("Failed to connect to server");
    }
    setLoading(false);
  };

  const copyToClipboard = (text, label) => {
    navigator.clipboard.writeText(text);
    toast.info(`${label} copied!`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-2 text-gray-800">✉️ AI Email Generator</h1>
        <p className="text-center text-gray-600 mb-10">Generate perfect emails in seconds</p>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <textarea
            className="w-full h-32 p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-y"
            placeholder="Write a leave application for college..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
          />

          <div className="mt-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Tone</label>
            <div className="flex gap-3">
              {['Formal', 'Friendly', 'Professional'].map((t) => (
                <button
                  key={t}
                  onClick={() => setTone(t)}
                  className={`px-5 py-2.5 rounded-xl font-medium transition-all ${
                    tone === t
                      ? 'bg-indigo-600 text-white shadow'
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={generateEmail}
            disabled={loading}
            className="mt-8 w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-semibold py-4 rounded-xl text-lg transition-all flex items-center justify-center gap-2"
          >
            {loading ? 'Generating...' : '✨ Generate Email'}
          </button>
        </div>

        {email && (
          <EmailOutput
            email={email}
            onCopy={copyToClipboard}
          />
        )}
      </div>

      <ToastContainer position="top-center" autoClose={2000} />
    </div>
  );
}

export default App;
