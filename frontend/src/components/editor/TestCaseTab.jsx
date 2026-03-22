const TestCaseTab = ({ runResult }) => {
  return (
    <div className="flex-1 p-4 overflow-y-auto bg-gray-50">
      <h3 className="font-semibold text-gray-900 mb-4">Test Results</h3>
      {runResult ? (
        <div className={`p-4 rounded-lg border ${
          runResult.success
            ? 'bg-green-50 border-green-200 text-green-800'
            : 'bg-red-50 border-red-200 text-red-800'
        }`}>
          <div>
            {runResult.success ? (
              <div>
                <h4 className="font-bold">✅ All test cases passed!</h4>
                <p className="text-sm mt-2">Runtime: {runResult.runtime} sec</p>
                <p className="text-sm">Memory: {runResult.memory} KB</p>

                <div className="mt-4 space-y-2">
                  {runResult.testCases?.map((tc, i) => (
                    <div key={i} className="bg-white p-3 rounded border border-gray-200 text-xs">
                      <div className="font-mono text-gray-800">
                        <div><span className="font-medium">Input:</span> {tc.stdin}</div>
                        <div><span className="font-medium">Expected:</span> {tc.expected_output}</div>
                        <div><span className="font-medium">Output:</span> {tc.stdout}</div>
                        <div className="text-green-600 font-medium">✓ Passed</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div>
                <h4 className="font-bold">❌ Some test cases failed</h4>
                <div className="mt-4 space-y-2">
                  {runResult.testCases?.map((tc, i) => (
                    <div key={i} className="bg-white p-3 rounded border border-gray-200 text-xs">
                      <div className="font-mono text-gray-800">
                        <div><span className="font-medium">Input:</span> {tc.stdin}</div>
                        <div><span className="font-medium">Expected:</span> {tc.expected_output}</div>
                        <div><span className="font-medium">Output:</span> {tc.stdout}</div>
                        <div className={Number(tc.status_id) === 3 ? 'text-green-600' : 'text-red-600'}>
                          {Number(tc.status_id) === 3 ? '✓ Passed' : '✗ Failed'}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="text-gray-500 bg-white p-6 rounded-lg border border-gray-200 text-center">
          Click "Run" to test your code with the example test cases.
        </div>
      )}
    </div>
  );
};

export default TestCaseTab;