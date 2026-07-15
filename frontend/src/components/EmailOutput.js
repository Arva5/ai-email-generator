import React from 'react';

const EmailOutput = ({ email, onCopy }) => {
  return (
    <div className="mt-8 bg-white rounded-2xl shadow-xl p-8">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold text-lg">Subject</h3>
          <button
            onClick={() => onCopy(email.subject, "Subject")}
            className="text-sm text-indigo-600 hover:text-indigo-700 font-medium"
          >
            📋 Copy
          </button>
        </div>
        <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 text-lg font-medium">
          {email.subject}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold text-lg">Email Body</h3>
          <button
            onClick={() => onCopy(email.body, "Email body")}
            className="text-sm text-indigo-600 hover:text-indigo-700 font-medium"
          >
            📋 Copy
          </button>
        </div>
        <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 whitespace-pre-wrap leading-relaxed text-[15px]">
          {email.body}
        </div>
      </div>
    </div>
  );
};

export default EmailOutput;