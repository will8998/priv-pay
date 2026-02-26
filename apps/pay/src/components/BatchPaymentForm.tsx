'use client';
import { toast } from 'sonner';
import PrivacyCallout from '@/components/PrivacyCallout';
import { getErrorMessage } from '@/lib/errors';

import { useState, useRef, useCallback } from 'react';
import { useBalance } from './useBalance';
import { useWallet } from './WalletProvider';
import { useNetwork, getUsdcMint } from '@/lib/network-config';
import { generateMetaAddress, generateClaimSecret, hashClaimSecret, bytesToHex } from '@priv/crypto';
import { createCreatePaymentIx, findEscrow } from '@priv/sdk';
import { getAssociatedTokenAddress } from '@solana/spl-token';
import { PublicKey, Transaction } from '@solana/web3.js';

interface Payment {
  amount: string;
  note: string;
}

interface ProcessedPayment extends Payment {
  id: string;
  status: 'pending' | 'processing' | 'success' | 'failed';
  claimLink?: string;
  txSignature?: string;
  error?: string;
}

type InputMode = 'csv' | 'manual';


export function BatchPaymentForm() {
  const { connection, connected, publicKey, signTransaction } = useWallet();
  const { network } = useNetwork();
  const { sol, usdc, loading: balanceLoading } = useBalance();
  
  const [inputMode, setInputMode] = useState<InputMode>('csv');
  const [payments, setPayments] = useState<Payment[]>([]);
  const [processedPayments, setProcessedPayments] = useState<ProcessedPayment[]>([]);
  const [isDragOver, setIsDragOver] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentProgress, setCurrentProgress] = useState({ current: 0, total: 0 });
  const [showResults, setShowResults] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [manualPayments, setManualPayments] = useState<Payment[]>([
    { amount: '', note: '' }
  ]);

  const totalAmount = payments.reduce((sum, payment) => {
    const amount = parseFloat(payment.amount) || 0;
    return sum + amount;
  }, 0);

  const totalFees = totalAmount * 0.0025;
  const totalCost = totalAmount + totalFees;

  const parseCSV = (text: string): Payment[] => {
    const lines = text.trim().split('\n');
    const payments: Payment[] = [];
    
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue;
      
      const parts = line.split(',');
      if (parts.length < 2) continue;
      
      const amount = parts[0].trim();
      const note = parts.slice(1).join(',').trim();
      
      if (amount && note) {
        payments.push({ amount, note });
      }
    }
    
    return payments;
  };

  const handleFileSelect = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      const parsedPayments = parseCSV(text);
      setPayments(parsedPayments);
    };
    reader.readAsText(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = Array.from(e.dataTransfer.files);
    const csvFile = files.find(file => file.name.endsWith('.csv') || file.type === 'text/csv');
    
    if (csvFile) {
      handleFileSelect(csvFile);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const addManualRow = () => {
    setManualPayments([...manualPayments, { amount: '', note: '' }]);
  };

  const removeManualRow = (index: number) => {
    if (manualPayments.length > 1) {
      setManualPayments(manualPayments.filter((_, i) => i !== index));
    }
  };

  const updateManualPayment = (index: number, field: 'amount' | 'note', value: string) => {
    const updated = [...manualPayments];
    updated[index][field] = value;
    setManualPayments(updated);
    
    const validPayments = updated.filter(p => p.amount && p.note);
    setPayments(validPayments);
  };

  const executePayments = async () => {
    if (!publicKey || !signTransaction || !payments.length) return;

    setIsProcessing(true);
    setShowResults(true);
    setCurrentProgress({ current: 0, total: payments.length });

    const processed: ProcessedPayment[] = payments.map((payment, index) => ({
      ...payment,
      id: `payment-${index}`,
      status: 'pending'
    }));

    setProcessedPayments(processed);

    try {
      const creatorAta = await getAssociatedTokenAddress(new PublicKey(getUsdcMint(network)), publicKey);
      
      for (let i = 0; i < payments.length; i += 2) {
        const batch = payments.slice(i, i + 2);
        const batchProcessed = processed.slice(i, i + 2);
        
        try {
          batchProcessed.forEach(p => p.status = 'processing');
          setProcessedPayments([...processed]);
          
          const tx = new Transaction();
          const batchData: Array<{
            payment: ProcessedPayment;
            meta: ReturnType<typeof generateMetaAddress>;
            claimSecret: Uint8Array;
            nonce: bigint;
            escrowAddress: PublicKey;
          }> = [];

          for (const payment of batch) {
            const meta = generateMetaAddress();
            const claimSecret = generateClaimSecret();
            const claimHash = hashClaimSecret(claimSecret);
            const nonce = BigInt(Math.floor(Math.random() * Number.MAX_SAFE_INTEGER));
            const [escrowAddress] = findEscrow(publicKey, nonce);

            const ix = createCreatePaymentIx({
              creator: publicKey,
              creatorTokenAccount: creatorAta,
              tokenMint: new PublicKey(getUsdcMint(network)),
              amount: BigInt(Math.round(parseFloat(payment.amount) * 1_000_000)),
              claimHash,
              recipientSpendPubkey: meta.spendPubkey,
              recipientViewPubkey: meta.viewPubkey,
              expiry: Math.floor(Date.now() / 1000) + 7 * 24 * 60 * 60,
              nonce,
            });

            tx.add(ix);
            
            const processedPayment = batchProcessed.find(p => p.amount === payment.amount && p.note === payment.note);
            if (processedPayment) {
              batchData.push({
                payment: processedPayment,
                meta,
                claimSecret,
                nonce,
                escrowAddress
              });
            }
          }

          const { blockhash, lastValidBlockHeight } = await connection.getLatestBlockhash();
          tx.recentBlockhash = blockhash;
          tx.feePayer = publicKey;
          
          const signed = await signTransaction(tx);
          const sig = await connection.sendRawTransaction(signed.serialize());
          await connection.confirmTransaction({ 
            signature: sig, 
            blockhash, 
            lastValidBlockHeight 
          });

          batchData.forEach(({ payment, escrowAddress, claimSecret }) => {
            payment.status = 'success';
            payment.claimLink = `${window.location.origin}/claim?escrow=${escrowAddress.toBase58()}&secret=${bytesToHex(claimSecret)}`;
            payment.txSignature = sig;
          });

        } catch (error) {
          console.error('Batch payment failed:', error);
          batchProcessed.forEach(p => {
            p.status = 'failed';
            p.error = getErrorMessage(error);
          });
        }

        setCurrentProgress({ current: Math.min(i + 2, payments.length), total: payments.length });
        setProcessedPayments([...processed]);
      }

    } catch (error) {
      console.error('Batch payment execution failed:', error);
    } finally {
      const successCount = processedPayments.filter(p => p.status === 'success').length;
      if (successCount > 0) {
        toast.success('Batch payment created');
      }
      setIsProcessing(false);
    }
  };

  const copyAllLinks = async () => {
    const links = processedPayments
      .filter(p => p.claimLink)
      .map(p => p.claimLink)
      .join('\n');
    
    try {
      await navigator.clipboard.writeText(links);
    } catch (error) {
      console.error('Failed to copy links:', error);
    }
  };

  const downloadResults = () => {
    const csvContent = processedPayments
      .map(p => `${p.amount},${p.note},${p.status},${p.claimLink || ''},${p.txSignature || ''}`)
      .join('\n');
    
    const header = 'Amount,Note,Status,Claim Link,Transaction\n';
    const blob = new Blob([header + csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = 'batch-payment-results.csv';
    a.click();
    
    URL.revokeObjectURL(url);
  };

  const retryFailedPayments = () => {
    const failedPayments = processedPayments
      .filter(p => p.status === 'failed')
      .map(p => ({ amount: p.amount, note: p.note }));
    
    if (failedPayments.length > 0) {
      setPayments(failedPayments);
      setProcessedPayments([]);
      setShowResults(false);
    }
  };

  if (!connected) {
    return (
      <div className="border-l-2 border-[#059669] bg-[#F6F9FC] px-4 py-3">
        <p className="text-[#425466] text-sm">Connect your wallet to send multiple confidential payments in a single batch.</p>
      </div>
    );
  }

  if (showResults) {
    const successCount = processedPayments.filter(p => p.status === 'success').length;
    const failedCount = processedPayments.filter(p => p.status === 'failed').length;

    return (
      <div className="space-y-8">
        {isProcessing && (
          <div className="border border-[#E3E8EE] bg-[#F6F9FC] p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] uppercase tracking-[0.15em] text-[#697386] font-medium">
                Processing payments
              </span>
              <span className="text-sm text-[#0A2540]">
                {currentProgress.current} of {currentProgress.total}
              </span>
            </div>
            <div className="w-full bg-[#E3E8EE] h-2">
              <div 
                className="bg-[#059669] h-2 transition-all duration-300"
                style={{ width: `${(currentProgress.current / currentProgress.total) * 100}%` }}
              />
            </div>
          </div>
        )}

        <div className="border border-[#E3E8EE] bg-[#F6F9FC] p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-0">
          <div className="flex items-center gap-6">
            <div>
              <span className="text-[11px] uppercase tracking-[0.15em] text-[#697386] font-medium">Success</span>
              <div className="text-[#059669] font-semibold">{successCount}</div>
            </div>
            {failedCount > 0 && (
              <div>
                <span className="text-[11px] uppercase tracking-[0.15em] text-[#697386] font-medium">Failed</span>
                <div className="text-[#dc2626] font-semibold">{failedCount}</div>
              </div>
            )}
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <button
              onClick={downloadResults}
              className="px-3 py-1 min-h-[44px] border border-[#E3E8EE] text-[#425466] text-sm hover:border-[#0A2540] hover:text-[#0A2540] transition-colors"
            >
              Download Results
            </button>
            {successCount > 0 && (
              <button
                onClick={copyAllLinks}
                className="px-3 py-1 min-h-[44px] border border-[#E3E8EE] text-[#425466] text-sm hover:border-[#0A2540] hover:text-[#0A2540] transition-colors"
              >
                Copy All Links
              </button>
            )}
            {failedCount > 0 && (
              <button
                onClick={retryFailedPayments}
                className="px-3 py-1 min-h-[44px] bg-[#dc2626] text-white text-sm hover:bg-[#b91c1c] transition-colors"
              >
                Retry Failed
              </button>
            )}
          </div>
        </div>

        <div className="border border-[#E3E8EE] bg-white">
          <div className="border-b border-[#E3E8EE] p-4">
            <h3 className="text-[11px] uppercase tracking-[0.15em] text-[#697386] font-medium">Results</h3>
          </div>
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-[#E3E8EE] bg-[#F6F9FC]">
                <tr>
                  <th className="px-4 py-3 text-left text-[11px] uppercase tracking-[0.15em] text-[#697386] font-medium">#</th>
                  <th className="px-4 py-3 text-left text-[11px] uppercase tracking-[0.15em] text-[#697386] font-medium">Amount</th>
                  <th className="px-4 py-3 text-left text-[11px] uppercase tracking-[0.15em] text-[#697386] font-medium">Note</th>
                  <th className="px-4 py-3 text-left text-[11px] uppercase tracking-[0.15em] text-[#697386] font-medium">Status</th>
                  <th className="px-4 py-3 text-left text-[11px] uppercase tracking-[0.15em] text-[#697386] font-medium">Claim Link</th>
                  <th className="px-4 py-3 text-left text-[11px] uppercase tracking-[0.15em] text-[#697386] font-medium">Transaction</th>
                </tr>
              </thead>
              <tbody>
                {processedPayments.map((payment, index) => (
                  <tr key={payment.id} className="border-b border-[#E3E8EE]">
                    <td className="px-4 py-3 text-sm text-[#697386]">{index + 1}</td>
                    <td className="px-4 py-3 text-sm text-[#0A2540] font-medium tabular-nums">${payment.amount} USDC</td>
                    <td className="px-4 py-3 text-sm text-[#425466] max-w-xs truncate">{payment.note}</td>
                    <td className="px-4 py-3 text-sm">
                      {payment.status === 'success' && <span className="text-[#059669]">✓ Success</span>}
                      {payment.status === 'failed' && <span className="text-[#dc2626]">✗ Failed</span>}
                      {payment.status === 'processing' && <span className="text-[#697386]">Processing...</span>}
                      {payment.status === 'pending' && <span className="text-[#697386]">Pending</span>}
                    </td>
                    <td className="px-4 py-3 text-sm">
                      {payment.claimLink && (
                        <button
                          onClick={() => navigator.clipboard.writeText(payment.claimLink!)}
                          className="text-[#059669] hover:text-[#047857] transition-colors"
                        >
                          Copy Link
                        </button>
                      )}
                    </td>
                    <td className="px-4 py-3 text-sm">
                      {payment.txSignature && (
                        <a
                          href={`https://explorer.solana.com/tx/${payment.txSignature}?cluster=devnet`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#059669] hover:text-[#047857] transition-colors"
                        >
                          View
                        </a>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {/* Mobile card view */}
          <div className="md:hidden space-y-2 p-4">
            {processedPayments.map((payment, index) => (
              <div key={payment.id} className="border border-[#E3E8EE] bg-white p-4 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-[#697386]">#{index + 1}</span>
                  <span className="text-sm font-medium text-[#0A2540]">${payment.amount} USDC</span>
                </div>
                <p className="text-sm text-[#425466] truncate">{payment.note}</p>
                <div className="flex justify-between items-center">
                  <div className="text-xs">
                    {payment.status === 'success' && <span className="text-[#059669]">✓ Success</span>}
                    {payment.status === 'failed' && <span className="text-[#dc2626]">✗ Failed</span>}
                    {payment.status === 'processing' && <span className="text-[#697386]">Processing...</span>}
                    {payment.status === 'pending' && <span className="text-[#697386]">Pending</span>}
                  </div>
                  <div className="flex gap-2 text-xs">
                    {payment.claimLink && (
                      <button
                        onClick={() => navigator.clipboard.writeText(payment.claimLink!)}
                        className="min-h-[44px] px-3 text-[#059669] hover:text-[#047857] transition-colors"
                      >
                        Copy Link
                      </button>
                    )}
                    {payment.txSignature && (
                      <a
                        href={`https://explorer.solana.com/tx/${payment.txSignature}?cluster=devnet`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[44px] px-3 flex items-center text-[#059669] hover:text-[#047857] transition-colors"
                      >
                        View
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={() => {
            setShowResults(false);
            setPayments([]);
            setProcessedPayments([]);
            setManualPayments([{ amount: '', note: '' }]);
          }}
          className="px-4 py-2 min-h-[44px] border border-[#E3E8EE] text-[#425466] text-sm hover:border-[#0A2540] hover:text-[#0A2540] transition-colors"
        >
          Start New Batch
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="border border-[#E3E8EE] bg-[#F6F9FC] p-4 flex items-center justify-between">
        <span className="text-[11px] uppercase tracking-[0.15em] text-[#697386] font-medium">Wallet Balance</span>
        <div className="flex items-center gap-4 text-sm">
          {balanceLoading ? (
            <span className="text-[#8898AA]">Loading...</span>
          ) : (
            <>
              <span className="text-[#0A2540] font-medium tabular-nums">{usdc !== null ? usdc.toFixed(2) : '—'} USDC</span>
              <span className="text-[#697386] tabular-nums">{sol !== null ? sol.toFixed(4) : '—'} SOL</span>
            </>
          )}
        </div>
      </div>

      <div className="border border-[#E3E8EE] bg-white">
        <div className="flex">
          <button
            onClick={() => setInputMode('csv')}
            className={`flex-1 px-4 min-h-[44px] text-sm font-medium transition-colors border-r border-[#E3E8EE] btn-press ${
              inputMode === 'csv'
                ? 'bg-[#0A2540] text-white'
                : 'bg-white text-[#425466] hover:bg-[#F6F9FC]'
            }`}
          >
            CSV Upload
          </button>
          <button
            onClick={() => setInputMode('manual')}
            className={`flex-1 px-4 min-h-[44px] text-sm font-medium transition-colors btn-press ${
              inputMode === 'manual'
                ? 'bg-[#0A2540] text-white'
                : 'bg-white text-[#425466] hover:bg-[#F6F9FC]'
            }`}
          >
            Manual Entry
          </button>
        </div>

        {inputMode === 'csv' && (
          <div className="p-6">
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed min-h-[160px] md:min-h-auto p-8 text-center cursor-pointer transition-colors ${
                isDragOver
                  ? 'border-[#0A2540] bg-[#F6F9FC]'
                  : 'border-[#E3E8EE] bg-white hover:border-[#0A2540] hover:bg-[#F6F9FC]'
              }`}
            >
              <svg className="mx-auto h-12 w-12 text-[#697386] mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
              <p className="text-lg text-[#0A2540] font-medium mb-2">
                Drop your CSV file here or click to browse
              </p>
              <p className="text-sm text-[#697386]">
                Format: amount,note (one payment per row)
              </p>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept=".csv"
              onChange={handleFileInputChange}
              className="hidden"
            />
            <div className="mt-4 text-xs text-[#697386]">
              <p className="font-medium">Example CSV format:</p>
              <pre className="bg-[#F6F9FC] p-2 mt-1 border border-[#E3E8EE]">
100.00,Salary payment for John{'\n'}50.00,Contractor payment{'\n'}25.50,Expense reimbursement
              </pre>
            </div>
            <p className="text-[11px] text-[#8898AA] mt-2">CSV files should contain one payment per line: amount,note. No headers required.</p>
          </div>
        )}

        {inputMode === 'manual' && (
          <div className="p-6 space-y-4">
            <label className="text-[11px] uppercase tracking-[0.15em] text-[#697386] font-medium block">
              Payment Details
            </label>
            {manualPayments.map((payment, index) => (
              <div key={index} className="flex flex-col md:flex-row gap-2 md:gap-4 items-stretch md:items-start">
                <div className="flex-1">
                  <input
                    inputMode="decimal"
                    placeholder="Amount (USDC)"
                    step="0.01"
                    value={payment.amount}
                    onChange={(e) => updateManualPayment(index, 'amount', e.target.value)}
                    className="w-full border border-[#E3E8EE] bg-[#F6F9FC] px-4 py-3 min-h-[44px] focus:border-[#0A2540] focus:outline-none input-focus"
                  />
                  <p className="text-[11px] text-[#8898AA] mt-1">Enter amount in USDC to send to this recipient.</p>
                </div>
                <div className="flex-2">
                  <input
                    type="text"
                    placeholder="Note/description"
                    value={payment.note}
                    onChange={(e) => updateManualPayment(index, 'note', e.target.value)}
                    className="w-full border border-[#E3E8EE] bg-[#F6F9FC] px-4 py-3 min-h-[44px] focus:border-[#0A2540] focus:outline-none input-focus"
                  />
                  <p className="text-[11px] text-[#8898AA] mt-1">Description for this payment (invoice reference, memo, etc).</p>
                </div>
                {manualPayments.length > 1 && (
                  <button
                    onClick={() => removeManualRow(index)}
                    className="px-3 py-3 min-h-[44px] min-w-[44px] text-[#dc2626] hover:bg-[#fef2f2] transition-colors"
                  >
                    ✕
                  </button>
                )}
              </div>
            ))}
            <button
              onClick={addManualRow}
              className="w-full border border-dashed border-[#E3E8EE] py-3 min-h-[44px] text-[#425466] hover:border-[#0A2540] hover:text-[#0A2540] transition-colors"
            >
              + Add Payment
            </button>
          </div>
        )}
      </div>

      {payments.length > 0 && (
        <div className="border border-[#E3E8EE] bg-white">
          <div className="border-b border-[#E3E8EE] p-4">
            <h3 className="text-[11px] uppercase tracking-[0.15em] text-[#697386] font-medium">Preview</h3>
          </div>
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-[#E3E8EE] bg-[#F6F9FC]">
                <tr>
                  <th className="px-4 py-3 text-left text-[11px] uppercase tracking-[0.15em] text-[#697386] font-medium">#</th>
                  <th className="px-4 py-3 text-left text-[11px] uppercase tracking-[0.15em] text-[#697386] font-medium">Amount</th>
                  <th className="px-4 py-3 text-left text-[11px] uppercase tracking-[0.15em] text-[#697386] font-medium">Note</th>
                  <th className="px-4 py-3 text-left text-[11px] uppercase tracking-[0.15em] text-[#697386] font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {payments.map((payment, index) => (
                  <tr key={index} className="border-b border-[#E3E8EE]">
                    <td className="px-4 py-3 text-sm text-[#697386]">{index + 1}</td>
                    <td className="px-4 py-3 text-sm text-[#0A2540] font-medium tabular-nums">${payment.amount} USDC</td>
                    <td className="px-4 py-3 text-sm text-[#425466]">{payment.note}</td>
                    <td className="px-4 py-3 text-sm text-[#697386]">Ready</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {/* Mobile card view */}
          <div className="md:hidden space-y-2 p-4">
            {payments.map((payment, index) => (
              <div key={index} className="border border-[#E3E8EE] bg-white p-4 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-[#697386]">#{index + 1}</span>
                  <span className="text-sm font-medium text-[#0A2540]">${payment.amount} USDC</span>
                </div>
                <p className="text-sm text-[#425466] truncate">{payment.note}</p>
                <div className="text-xs text-[#697386]">Ready</div>
              </div>
            ))}
          </div>
          
          <div className="border-t border-[#E3E8EE] p-4 bg-[#F6F9FC] space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-[#425466]">Total payments</span>
              <span className="text-[#0A2540] font-medium">{payments.length}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-[#425466]">Total amount</span>
              <span className="text-[#0A2540] font-medium tabular-nums">${totalAmount.toFixed(2)} USDC</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-[#425466]">Total fees (0.25% each)</span>
              <span className="text-[#697386] tabular-nums">${totalFees.toFixed(4)} USDC</span>
            </div>
            <div className="border-t border-[#E3E8EE] pt-2 flex justify-between text-sm">
              <span className="text-[#425466]">Total cost</span>
              <span className="text-[#0A2540] font-semibold tabular-nums">${totalCost.toFixed(4)} USDC</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-[#8898AA]">Network fees</span>
              <span className="text-[#8898AA] tabular-nums">~{Math.ceil(payments.length / 2) * 0.01} SOL</span>
            </div>
          </div>
        </div>
      )}

      {payments.length > 0 && usdc !== null && totalCost > usdc && (
        <div className="border-l-2 border-[#dc2626] bg-[#fef2f2] px-4 py-3">
          <p className="text-[#dc2626] text-sm">
            Insufficient USDC balance. You need ${totalCost.toFixed(2)} but have ${usdc.toFixed(2)} available.
          </p>
        </div>
      )}

      {payments.length > 0 && (
        <button
          onClick={executePayments}
          disabled={isProcessing || (usdc !== null && totalCost > usdc)}
          className="w-full px-6 py-4 min-h-[48px] bg-[#0A2540] text-white hover:bg-[#0d3050] font-medium transition-colors disabled:opacity-40 disabled:cursor-not-allowed btn-press"
        >
          {isProcessing ? 'Processing Payments...' : `Send All ${payments.length} Payments`}
        </button>
      )}

      <PrivacyCallout variant="compact" />
    </div>
  );
}