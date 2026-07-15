import React from 'react';
import './ResultsPanel.css';

interface ResultsPanelProps {
  result: any;
}

export const ResultsPanel: React.FC<ResultsPanelProps> = ({ result }) => {
  if (!result) {
    return (
      <div className="results-panel neural-glass-panel">
        <h2 className="panel-title digital-text">Exploit Results</h2>
        <div className="empty-state">
          <div className="empty-icon">⚡</div>
          <h3>Ready to Exploit</h3>
          <p>Configure and start a Commix command injection exploit</p>
        </div>
      </div>
    );
  }

  const formatDuration = (ms?: number) => {
    if (!ms) return 'N/A';
    const seconds = Math.floor(ms / 1000);
    return `${seconds}s`;
  };

  return (
    <div className="results-panel neural-glass-panel">
      <h2 className="panel-title digital-text">Exploit Results</h2>
      <div className="results-summary">
        <div className="summary-item">
          <strong>Status:</strong> 
          <span className={`status-${result.status}`}>{result.status}</span>
        </div>
        {result.duration && (
          <div className="summary-item">
            <strong>Duration:</strong> {formatDuration(result.duration)}
          </div>
        )}
        {result.vulnerabilities && (
          <div className="summary-item">
            <strong>Vulnerabilities Found:</strong> {result.vulnerabilities.length}
          </div>
        )}
        {result.commands && (
          <div className="summary-item">
            <strong>Commands Executed:</strong> {result.commands.length}
          </div>
        )}
      </div>

      <div className="results-content">
        {result.vulnerabilities && result.vulnerabilities.length > 0 ? (
          <div className="vulnerabilities-section">
            <h3 className="section-title">Command Injection Vulnerabilities</h3>
            <div className="vulnerabilities-list">
              {result.vulnerabilities.map((vuln: any, index: number) => (
                <div key={index} className="vulnerability-card">
                  <div className="vulnerability-header">
                    <div className="vulnerability-type">{vuln.type}</div>
                    <div className="vulnerability-technique">{vuln.technique}</div>
                  </div>
                  <div className="vulnerability-details">
                    <div className="detail-row">
                      <span className="detail-label">Parameter:</span>
                      <span className="detail-value">{vuln.parameter}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Payload:</span>
                      <span className="detail-value code-text">{vuln.payload}</span>
                    </div>
                    {vuln.os && (
                      <div className="detail-row">
                        <span className="detail-label">OS:</span>
                        <span className="detail-value">{vuln.os}</span>
                      </div>
                    )}
                    {vuln.shell && (
                      <div className="detail-row">
                        <span className="detail-label">Shell:</span>
                        <span className="detail-value">{vuln.shell}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : result.status === 'completed' ? (
          <div className="empty-state">
            <div className="empty-icon">✓</div>
            <h3>No Vulnerabilities Found</h3>
            <p>The target appears to be secure against command injection.</p>
          </div>
        ) : null}

        {result.commands && result.commands.length > 0 ? (
          <div className="commands-section">
            <h3 className="section-title">Command Execution Log</h3>
            <div className="commands-list">
              {result.commands.map((cmd: any, index: number) => (
                <div key={index} className={`command-card ${cmd.success ? 'success' : 'failed'}`}>
                  <div className="command-header">
                    <div className="command-text code-text">{cmd.command}</div>
                    <div className={`command-status ${cmd.success ? 'success' : 'failed'}`}>
                      {cmd.success ? '✓' : '✗'}
                    </div>
                  </div>
                  {cmd.output && (
                    <div className="command-output code-text">{cmd.output}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};
