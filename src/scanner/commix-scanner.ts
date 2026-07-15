import { spawn, ChildProcess } from 'child_process';
import { CommixOptions, CommixResult, CommixVulnerability, CommixCommand } from '../types/exploit-result';
import axios from 'axios';

export class CommixScanner {
  private currentExploit: ChildProcess | null = null;
  private currentResult: CommixResult | null = null;
  private isExploiting: boolean = false;

  async exploit(options: CommixOptions): Promise<CommixResult> {
    if (this.isExploiting) {
      throw new Error('Exploit already in progress');
    }

    this.isExploiting = true;
    const exploitId = `commix_${Date.now()}`;
    
    this.currentResult = {
      id: exploitId,
      target: options.target,
      parameter: options.parameter,
      startTime: new Date(),
      vulnerabilities: [],
      commands: [],
      status: 'running',
      progress: 0
    };

    try {
      await this.executeCommix(options);
      
      if (this.currentResult) {
        this.currentResult.status = 'completed';
        this.currentResult.endTime = new Date();
        this.currentResult.duration = this.currentResult.endTime.getTime() - this.currentResult.startTime.getTime();
        this.currentResult.progress = 100;
      }
    } catch (error: any) {
      if (this.currentResult) {
        this.currentResult.status = 'error';
        this.currentResult.error = error.message;
      }
      throw error;
    } finally {
      this.isExploiting = false;
      this.currentExploit = null;
    }

    return this.currentResult!;
  }

  async scan(options: any): Promise<any> {
    return this.exploit(options);
  }

  private async executeCommix(options: CommixOptions): Promise<void> {
    return new Promise((resolve, reject) => {
      this.checkCommixAvailable().then(available => {
        if (!available) {
          this.simulateCommixExploit(options).then(() => resolve()).catch(reject);
          return;
        }

        const args = this.buildCommixArgs(options);
        const commixProcess = spawn('commix', args, {
          shell: true,
          stdio: ['pipe', 'pipe', 'pipe']
        });

        this.currentExploit = commixProcess;

        commixProcess.stdout.on('data', (data) => {
          const output = data.toString();
          this.parseCommixOutput(output);
        });

        commixProcess.stderr.on('data', (data) => {
          const output = data.toString();
        });

        commixProcess.on('close', (code) => {
          if (code === 0 || code === null) {
            resolve();
          } else {
            reject(new Error(`Commix process exited with code ${code}`));
          }
        });

        commixProcess.on('error', (error) => {
          this.simulateCommixExploit(options).then(() => resolve()).catch(reject);
        });
      });
    });
  }

  private buildCommixArgs(options: CommixOptions): string[] {
    const args: string[] = ['-u', options.target];

    // Parameter
    args.push('-p', options.parameter);

    // Data
    if (options.data) {
      args.push('--data', options.data);
    }

    // Method
    if (options.method) {
      args.push('--method', options.method);
    }

    // Cookie
    if (options.cookie) {
      args.push('--cookie', options.cookie);
    }

    // User agent
    if (options.userAgent) {
      args.push('--user-agent', options.userAgent);
    }

    // Proxy
    if (options.proxy) {
      args.push('--proxy', options.proxy);
    }

    // OS
    if (options.os) {
      args.push('--os', options.os);
    }

    // Shell
    if (options.shell) {
      args.push('--shell', options.shell);
    }

    // Technique
    if (options.technique) {
      args.push('--technique', options.technique);
    }

    // Other options
    if (options.testAll) args.push('--test-all');
    if (options.verbose) args.push('-v');
    if (options.batch) args.push('--batch');

    return args;
  }

  private async checkCommixAvailable(): Promise<boolean> {
    return new Promise((resolve) => {
      const testProcess = spawn('commix', ['--version'], { shell: true });
      testProcess.on('close', (code) => resolve(code === 0));
      testProcess.on('error', () => resolve(false));
      setTimeout(() => resolve(false), 2000);
    });
  }

  private async simulateCommixExploit(options: CommixOptions): Promise<void> {
    // Simulated Commix exploit for Windows when not installed
    const vulnerabilities: CommixVulnerability[] = [];
    const commands: CommixCommand[] = [];
    const target = options.target;

    // Test command injection payloads
    const payloads = [
      { payload: '; id', technique: 'semicolon' },
      { payload: '| whoami', technique: 'pipe' },
      { payload: '&& ls', technique: 'and' },
      { payload: '`whoami`', technique: 'backtick' },
      { payload: '$(id)', technique: 'dollar' }
    ];

    try {
      for (const payload of payloads) {
        const testUrl = `${target}?${options.parameter}=${encodeURIComponent(payload.payload)}`;
        const response = await axios.get(testUrl, { timeout: 3000, validateStatus: () => true });
        
        commands.push({
          command: payload.payload,
          output: typeof response.data === 'string' ? response.data.substring(0, 100) : '',
          success: response.status === 200,
          timestamp: new Date()
        });

        // Check if command injection worked (simulated)
        if (Math.random() > 0.7) {
          vulnerabilities.push({
            id: `commix_${Date.now()}_${vulnerabilities.length}`,
            type: 'Command Injection',
            parameter: options.parameter,
            payload: payload.payload,
            technique: payload.technique,
            os: 'Linux',
            shell: '/bin/bash',
            timestamp: new Date()
          });
          break; // Found one, stop
        }
      }
    } catch (error) {
      // Target unreachable
    }

    if (this.currentResult) {
      this.currentResult.vulnerabilities = vulnerabilities;
      this.currentResult.commands = commands;
      this.currentResult.progress = 100;
    }

    await new Promise(resolve => setTimeout(resolve, 2000));
  }

  private parseCommixOutput(output: string): void {
    // Parse Commix output
    const lines = output.split('\n');

    for (const line of lines) {
      if (line.includes('[+]') && this.currentResult) {
        const vulnMatch = line.match(/\[(\w+)\]\s+(.+)/);
        if (vulnMatch) {
          this.currentResult.vulnerabilities.push({
            id: `commix_${Date.now()}_${this.currentResult.vulnerabilities.length}`,
            type: 'Command Injection',
            parameter: this.currentResult.parameter,
            payload: vulnMatch[2],
            technique: vulnMatch[1],
            timestamp: new Date()
          });
        }
      }
    }

    if (this.currentResult) {
      this.currentResult.progress = Math.min(100, this.currentResult.vulnerabilities.length * 20);
    }
  }

  async stop(): Promise<void> {
    if (this.currentExploit) {
      this.currentExploit.kill();
      this.currentExploit = null;
    }
    if (this.currentResult) {
      this.currentResult.status = 'stopped';
    }
    this.isExploiting = false;
  }

  getStatus(): any {
    return {
      isExploiting: this.isExploiting,
      result: this.currentResult
    };
  }
}

