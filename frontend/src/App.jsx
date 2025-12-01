import React, { useState } from 'react';

function App() {
  const [url, setUrl] = useState('');
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const testAccessibility = async (e) => {
    e.preventDefault();
    if (!url) {
      setError('Please enter a URL.');
      return;
    }
    
    setLoading(true);
    setIssues([]);
    setError('');

    try {
      const response = await fetch(`http://localhost:5000/api/test?url=${url}`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch accessibility issues.');
      }

      const data = await response.json();
      setIssues(data.issues);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-900 text-white min-h-screen flex items-center justify-center p-4">
      <div className="bg-slate-800 p-10 rounded-xl shadow-2xl w-full max-w-3xl border border-slate-700">
        <h1 className="text-4xl font-extrabold mb-8 text-center text-indigo-400">Website Accessibility Tester</h1>
        
        <form onSubmit={testAccessibility} className="flex flex-col md:flex-row gap-4 mb-8">
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="flex-grow p-4 border border-slate-600 rounded-lg bg-slate-700 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors duration-200"
            placeholder="Enter website URL (e.g., https://example.com)"
            required
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-indigo-600 text-white p-4 rounded-lg font-semibold hover:bg-indigo-700 disabled:bg-indigo-400 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors duration-200"
          >
            {loading ? 'Scanning...' : 'Test Accessibility'}
          </button>
        </form>

        {error && (
          <div className="bg-red-900 border border-red-700 text-red-300 px-6 py-4 rounded-lg relative mb-6" role="alert">
            <span className="block font-medium">{error}</span>
          </div>
        )}

        {loading && (
          <div className="flex justify-center items-center h-32">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-indigo-500 border-t-transparent"></div>
          </div>
        )}

        {issues.length > 0 && (
          <div className="mt-10">
            <h2 className="text-2xl font-bold mb-4 text-gray-200">Issues Found: {issues.length}</h2>
            <div className="space-y-4">
              {issues.map((issue, index) => (
                <div key={index} className="bg-red-900 border border-red-700 p-6 rounded-lg shadow-md">
                  <p className="font-bold text-red-300 text-lg">Message: <span className="font-normal text-white">{issue.message}</span></p>
                  <p className="text-sm text-gray-300 mt-2">Context: <code className="bg-slate-700 p-2 rounded-md text-xs">{issue.context}</code></p>
                  <p className="text-sm text-gray-300 mt-1">Code: <code className="bg-slate-700 p-2 rounded-md text-xs">{issue.code}</code></p>
                </div>
              ))}
            </div>
          </div>
        )}

        {!loading && issues.length === 0 && !error && url && (
          <div className="bg-green-900 border border-green-700 text-green-300 px-6 py-4 rounded-lg relative">
            <p className="font-bold text-lg">No issues found!</p>
            <p className="mt-1 text-sm">The website is accessible according to Pa11y.</p>
          </div>
        )}

      </div>
    </div>
  );
}

export default App;