import React, { useState } from 'react';
import './ScanPanel.css';

interface ScanPanelProps {
  onScanStart: (options: any) => void;
  onScanStop: () => void;
  isScanning: boolean;
  progress: number;
}

export const ScanPanel: React.FC<ScanPanelProps> = ({ onScanStart, onScanStop, isScanning, progress }) => {
  const [target, setTarget] = useState('https://example.com/vulnerable.php');
  const [parameter, setParameter] = useState('cmd');
  const [method, setMethod] = useState<'GET' | 'POST'>('GET');
  const [data, setData] = useState('');
  const [cookie, setCookie] = useState('');
  const [userAgent, setUserAgent] = useState('');
  const [proxy, setProxy] = useState('');
  const [os, setOs] = useState('');
  const [shell, setShell] = useState('');
  const [technique, setTechnique] = useState('');
  const [testAll, setTestAll] = useState(false);
  const [verbose, setVerbose] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isScanning) {
      onScanStop();
    } else {
      onScanStart({
        target,
        parameter,
        method: method || undefined,
        data: data || undefined,
        cookie: cookie || undefined,
        userAgent: userAgent || undefined,
        proxy: proxy || undefined,
        os: os || undefined,
        shell: shell || undefined,
        technique: technique || undefined,
        testAll,
        verbose
      });
    }
  };

  return (
    <div className="scan-panel neural-glass-panel">
      <h2 className="panel-title digital-text">Commix Configuration</h2>
      <form onSubmit={handleSubmit} className="scan-form">
        <div className="form-group">
          <label className="form-label">Target URL</label>
          <input 
            type="text" 
            value={target} 
            onChange={(e) => setTarget(e.target.value)} 
            placeholder="https://example.com/vulnerable.php" 
            className="neural-input" 
            disabled={isScanning} 
          />
        </div>
        <div className="form-group">
          <label className="form-label">Vulnerable Parameter</label>
          <input 
            type="text" 
            value={parameter} 
            onChange={(e) => setParameter(e.target.value)} 
            placeholder="cmd" 
            className="neural-input" 
            disabled={isScanning} 
          />
        </div>
        <div className="form-group">
          <label className="form-label">HTTP Method</label>
          <div className="method-buttons">
            {(['GET', 'POST'] as const).map(meth => (
              <button
                key={meth}
                type="button"
                className={`method-btn ${method === meth ? 'active' : ''}`}
                onClick={() => setMethod(meth)}
                disabled={isScanning}
              >
                {meth}
              </button>
            ))}
          </div>
        </div>
        {method === 'POST' && (
          <div className="form-group">
            <label className="form-label">POST Data</label>
            <input 
              type="text" 
              value={data} 
              onChange={(e) => setData(e.target.value)} 
              placeholder="key=value&key2=value2" 
              className="neural-input" 
              disabled={isScanning} 
            />
          </div>
        )}
        <div className="form-group">
          <label className="form-label">Cookie (optional)</label>
          <input 
            type="text" 
            value={cookie} 
            onChange={(e) => setCookie(e.target.value)} 
            placeholder="session=abc123" 
            className="neural-input" 
            disabled={isScanning} 
          />
        </div>
        <div className="form-group">
          <label className="form-label">User-Agent (optional)</label>
          <input 
            type="text" 
            value={userAgent} 
            onChange={(e) => setUserAgent(e.target.value)} 
            placeholder="Custom User-Agent" 
            className="neural-input" 
            disabled={isScanning} 
          />
        </div>
        <div className="form-group">
          <label className="form-label">Proxy (optional)</label>
          <input 
            type="text" 
            value={proxy} 
            onChange={(e) => setProxy(e.target.value)} 
            placeholder="http://proxy:8080" 
            className="neural-input" 
            disabled={isScanning} 
          />
        </div>
        <div className="form-group">
          <label className="form-label">OS (optional)</label>
          <select 
            value={os} 
            onChange={(e) => setOs(e.target.value)} 
            className="neural-input" 
            disabled={isScanning}
          >
            <option value="">Auto-detect</option>
            <option value="linux">Linux</option>
            <option value="windows">Windows</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Shell (optional)</label>
          <input 
            type="text" 
            value={shell} 
            onChange={(e) => setShell(e.target.value)} 
            placeholder="/bin/bash" 
            className="neural-input" 
            disabled={isScanning} 
          />
        </div>
        <div className="form-group">
          <label className="form-label">Technique (optional)</label>
          <select 
            value={technique} 
            onChange={(e) => setTechnique(e.target.value)} 
            className="neural-input" 
            disabled={isScanning}
          >
            <option value="">All</option>
            <option value="semicolon">Semicolon</option>
            <option value="pipe">Pipe</option>
            <option value="and">AND</option>
            <option value="backtick">Backtick</option>
            <option value="dollar">Dollar</option>
          </select>
        </div>
        <div className="form-group checkbox-group">
          <label className="checkbox-label">
            <input 
              type="checkbox" 
              checked={testAll} 
              onChange={(e) => setTestAll(e.target.checked)} 
              disabled={isScanning} 
              className="neural-checkbox" 
            />
            <span>Test All Techniques</span>
          </label>
          <label className="checkbox-label">
            <input 
              type="checkbox" 
              checked={verbose} 
              onChange={(e) => setVerbose(e.target.checked)} 
              disabled={isScanning} 
              className="neural-checkbox" 
            />
            <span>Verbose Output</span>
          </label>
        </div>
        {isScanning && (
          <div className="progress-container">
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${progress}%` }}></div>
            </div>
            <span className="progress-text">{progress}%</span>
          </div>
        )}
        <button 
          type="submit" 
          className={`scan-button ${isScanning ? 'pulsing' : ''}`}
        >
          {isScanning ? 'Stop Exploit' : 'Start Commix Exploit'}
        </button>
      </form>
    </div>
  );
};
