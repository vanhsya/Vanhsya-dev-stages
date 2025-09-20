'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import {
  ShieldCheckIcon,
  LockClosedIcon,
  KeyIcon,
  FingerPrintIcon,
  EyeIcon,
  EyeSlashIcon,
  DevicePhoneMobileIcon,
  ComputerDesktopIcon,
  ClockIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  XMarkIcon,
  ArrowPathIcon,
  BoltIcon,
  CpuChipIcon,
  GlobeAltIcon,
  UserCircleIcon,
  CogIcon,
  BellIcon,
  DocumentTextIcon,
  QrCodeIcon,
  WifiIcon,
  SignalIcon,
  BanknotesIcon,
  CreditCardIcon,
  BuildingLibraryIcon,
  ShieldExclamationIcon,
  InformationCircleIcon
} from '@heroicons/react/24/outline';

interface SecurityLevel {
  level: number;
  name: string;
  description: string;
  features: string[];
  color: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface BiometricData {
  fingerprint: boolean;
  faceId: boolean;
  voiceId: boolean;
  retinalScan: boolean;
}

interface SecurityAudit {
  id: string;
  timestamp: Date;
  action: string;
  ipAddress: string;
  device: string;
  location: string;
  status: 'success' | 'warning' | 'blocked';
  riskLevel: 'low' | 'medium' | 'high';
}

interface WalletSecurity {
  encryptionLevel: string;
  multiSigEnabled: boolean;
  coldStoragePercentage: number;
  insuranceCoverage: number;
  auditScore: number;
  lastAudit: Date;
}

const securityLevels: SecurityLevel[] = [
  {
    level: 1,
    name: 'Basic Security',
    description: 'Standard password protection with email verification',
    features: ['Password Protection', 'Email Verification', 'Basic 2FA'],
    color: 'from-yellow-500 to-orange-500',
    icon: LockClosedIcon
  },
  {
    level: 2,
    name: 'Enhanced Security',
    description: 'Multi-factor authentication with device verification',
    features: ['SMS 2FA', 'Device Fingerprinting', 'IP Whitelisting', 'Session Management'],
    color: 'from-blue-500 to-purple-500',
    icon: ShieldCheckIcon
  },
  {
    level: 3,
    name: 'Advanced Security',
    description: 'Biometric authentication with hardware security keys',
    features: ['Biometric Auth', 'Hardware Keys', 'Encrypted Storage', 'Real-time Monitoring'],
    color: 'from-purple-500 to-pink-500',
    icon: FingerPrintIcon
  },
  {
    level: 4,
    name: 'Military Grade',
    description: 'Quantum-resistant encryption with AI threat detection',
    features: ['Quantum Encryption', 'AI Threat Detection', 'Zero-Knowledge Proofs', 'Multi-Sig Vault'],
    color: 'from-green-500 to-emerald-500',
    icon: CpuChipIcon
  }
];

const EnhancedYNOCoinSecurity: React.FC = () => {
  const [currentSecurityLevel, setCurrentSecurityLevel] = useState(2);
  const [biometricData, setBiometricData] = useState<BiometricData>({
    fingerprint: false,
    faceId: false,
    voiceId: false,
    retinalScan: false
  });
  const [securityAudits, setSecurityAudits] = useState<SecurityAudit[]>([]);
  const [walletSecurity, setWalletSecurity] = useState<WalletSecurity>({
    encryptionLevel: 'AES-256 + Quantum-Resistant',
    multiSigEnabled: true,
    coldStoragePercentage: 95,
    insuranceCoverage: 100000000, // $100M
    auditScore: 98.5,
    lastAudit: new Date('2024-01-15')
  });
  const [showPrivateKey, setShowPrivateKey] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [threatDetection, setThreatDetection] = useState({
    activeThreats: 0,
    blockedAttempts: 1247,
    lastScan: new Date(),
    status: 'secure' as 'secure' | 'warning' | 'critical'
  });

  useEffect(() => {
    // Simulate security audit data
    const mockAudits: SecurityAudit[] = [
      {
        id: '1',
        timestamp: new Date(Date.now() - 300000),
        action: 'Wallet Access',
        ipAddress: '192.168.1.100',
        device: 'MacBook Pro',
        location: 'New York, US',
        status: 'success',
        riskLevel: 'low'
      },
      {
        id: '2',
        timestamp: new Date(Date.now() - 1800000),
        action: 'Transaction Attempt',
        ipAddress: '45.123.45.67',
        device: 'Unknown Device',
        location: 'Unknown Location',
        status: 'blocked',
        riskLevel: 'high'
      },
      {
        id: '3',
        timestamp: new Date(Date.now() - 3600000),
        action: 'Login Success',
        ipAddress: '192.168.1.100',
        device: 'iPhone 15 Pro',
        location: 'New York, US',
        status: 'success',
        riskLevel: 'low'
      }
    ];
    setSecurityAudits(mockAudits);
  }, []);

  const enableBiometric = useCallback((type: keyof BiometricData) => {
    setIsScanning(true);
    setTimeout(() => {
      setBiometricData(prev => ({ ...prev, [type]: true }));
      setIsScanning(false);
    }, 3000);
  }, []);

  const runSecurityScan = useCallback(() => {
    setIsScanning(true);
    setTimeout(() => {
      setThreatDetection(prev => ({
        ...prev,
        lastScan: new Date(),
        status: 'secure'
      }));
      setIsScanning(false);
    }, 5000);
  }, []);

  const upgradeSecurityLevel = useCallback((level: number) => {
    setCurrentSecurityLevel(level);
  }, []);

  const renderSecurityLevel = (level: SecurityLevel, index: number) => (
    <motion.div
      key={level.level}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className={`relative p-6 rounded-2xl border-2 transition-all duration-300 cursor-pointer ${
        currentSecurityLevel >= level.level
          ? `bg-gradient-to-r ${level.color} text-white border-transparent shadow-2xl`
          : 'bg-white border-gray-200 hover:border-purple-300 hover:shadow-lg'
      }`}
      onClick={() => upgradeSecurityLevel(level.level)}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`p-3 rounded-xl ${
            currentSecurityLevel >= level.level ? 'bg-white/20' : 'bg-purple-100'
          }`}>
            <level.icon className={`w-6 h-6 ${
              currentSecurityLevel >= level.level ? 'text-white' : 'text-purple-600'
            }`} />
          </div>
          <div>
            <h3 className={`font-bold text-lg ${
              currentSecurityLevel >= level.level ? 'text-white' : 'text-gray-900'
            }`}>
              {level.name}
            </h3>
            <p className={`text-sm ${
              currentSecurityLevel >= level.level ? 'text-white/80' : 'text-gray-600'
            }`}>
              Level {level.level}
            </p>
          </div>
        </div>
        {currentSecurityLevel >= level.level && (
          <CheckCircleIcon className="w-6 h-6 text-white" />
        )}
      </div>

      <p className={`text-sm mb-4 ${
        currentSecurityLevel >= level.level ? 'text-white/90' : 'text-gray-600'
      }`}>
        {level.description}
      </p>

      <div className="space-y-2">
        {level.features.map((feature, i) => (
          <div key={i} className="flex items-center gap-2">
            <CheckCircleIcon className={`w-4 h-4 ${
              currentSecurityLevel >= level.level ? 'text-white' : 'text-green-500'
            }`} />
            <span className={`text-sm ${
              currentSecurityLevel >= level.level ? 'text-white' : 'text-gray-700'
            }`}>
              {feature}
            </span>
          </div>
        ))}
      </div>

      {currentSecurityLevel < level.level && (
        <button className="w-full mt-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white py-2 px-4 rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition-all duration-200">
          Upgrade to Level {level.level}
        </button>
      )}
    </motion.div>
  );

  const renderBiometricSetup = () => (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-purple-100 rounded-xl">
          <FingerPrintIcon className="w-6 h-6 text-purple-600" />
        </div>
        <div>
          <h3 className="font-bold text-lg text-gray-900">Biometric Authentication</h3>
          <p className="text-sm text-gray-600">Secure your wallet with biometric verification</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {[
          { key: 'fingerprint', label: 'Fingerprint', icon: FingerPrintIcon },
          { key: 'faceId', label: 'Face ID', icon: UserCircleIcon },
          { key: 'voiceId', label: 'Voice ID', icon: DevicePhoneMobileIcon },
          { key: 'retinalScan', label: 'Retinal Scan', icon: EyeIcon }
        ].map((biometric) => (
          <div
            key={biometric.key}
            className={`p-4 rounded-xl border-2 transition-all duration-200 ${
              biometricData[biometric.key as keyof BiometricData]
                ? 'bg-green-50 border-green-200'
                : 'bg-gray-50 border-gray-200 hover:border-purple-300'
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <biometric.icon className={`w-5 h-5 ${
                biometricData[biometric.key as keyof BiometricData] ? 'text-green-600' : 'text-gray-600'
              }`} />
              {biometricData[biometric.key as keyof BiometricData] ? (
                <CheckCircleIcon className="w-5 h-5 text-green-600" />
              ) : (
                <button
                  onClick={() => enableBiometric(biometric.key as keyof BiometricData)}
                  className="text-xs bg-purple-600 text-white px-3 py-1 rounded-full hover:bg-purple-700 transition-colors"
                  disabled={isScanning}
                >
                  {isScanning ? 'Scanning...' : 'Enable'}
                </button>
              )}
            </div>
            <div className="text-sm font-medium text-gray-900">{biometric.label}</div>
            <div className={`text-xs ${
              biometricData[biometric.key as keyof BiometricData] ? 'text-green-600' : 'text-gray-500'
            }`}>
              {biometricData[biometric.key as keyof BiometricData] ? 'Active' : 'Not configured'}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderSecurityAudit = () => (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-blue-100 rounded-xl">
            <DocumentTextIcon className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h3 className="font-bold text-lg text-gray-900">Security Audit Log</h3>
            <p className="text-sm text-gray-600">Recent security events and activities</p>
          </div>
        </div>
        <button
          onClick={runSecurityScan}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          disabled={isScanning}
        >
          <ArrowPathIcon className={`w-4 h-4 ${isScanning ? 'animate-spin' : ''}`} />
          {isScanning ? 'Scanning...' : 'Run Scan'}
        </button>
      </div>

      <div className="space-y-3">
        {securityAudits.map((audit) => (
          <div
            key={audit.id}
            className={`p-4 rounded-lg border-l-4 ${
              audit.status === 'success'
                ? 'bg-green-50 border-green-400'
                : audit.status === 'warning'
                ? 'bg-yellow-50 border-yellow-400'
                : 'bg-red-50 border-red-400'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                {audit.status === 'success' ? (
                  <CheckCircleIcon className="w-5 h-5 text-green-600" />
                ) : audit.status === 'warning' ? (
                  <ExclamationTriangleIcon className="w-5 h-5 text-yellow-600" />
                ) : (
                  <XMarkIcon className="w-5 h-5 text-red-600" />
                )}
                <span className="font-medium text-gray-900">{audit.action}</span>
              </div>
              <span className={`text-xs px-2 py-1 rounded-full ${
                audit.riskLevel === 'low'
                  ? 'bg-green-100 text-green-700'
                  : audit.riskLevel === 'medium'
                  ? 'bg-yellow-100 text-yellow-700'
                  : 'bg-red-100 text-red-700'
              }`}>
                {audit.riskLevel.toUpperCase()} RISK
              </span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs text-gray-600">
              <div>IP: {audit.ipAddress}</div>
              <div>Device: {audit.device}</div>
              <div>Location: {audit.location}</div>
              <div>Time: {audit.timestamp.toLocaleTimeString()}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderWalletSecurity = () => (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-green-100 rounded-xl">
          <ShieldCheckIcon className="w-6 h-6 text-green-600" />
        </div>
        <div>
          <h3 className="font-bold text-lg text-gray-900">Wallet Security Status</h3>
          <p className="text-sm text-gray-600">Comprehensive security metrics and insurance</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-sm text-gray-600">Encryption Level</span>
            <span className="font-semibold text-gray-900">{walletSecurity.encryptionLevel}</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-sm text-gray-600">Multi-Signature</span>
            <span className={`font-semibold ${walletSecurity.multiSigEnabled ? 'text-green-600' : 'text-red-600'}`}>
              {walletSecurity.multiSigEnabled ? 'Enabled' : 'Disabled'}
            </span>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-sm text-gray-600">Cold Storage</span>
            <span className="font-semibold text-gray-900">{walletSecurity.coldStoragePercentage}%</span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-sm text-gray-600">Insurance Coverage</span>
            <span className="font-semibold text-gray-900">
              ${(walletSecurity.insuranceCoverage / 1000000).toFixed(0)}M
            </span>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-sm text-gray-600">Security Score</span>
            <span className="font-semibold text-green-600">{walletSecurity.auditScore}/100</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-sm text-gray-600">Last Audit</span>
            <span className="font-semibold text-gray-900">
              {walletSecurity.lastAudit.toLocaleDateString()}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-6 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
        <div className="flex items-center gap-2 mb-2">
          <CheckCircleIcon className="w-5 h-5 text-green-600" />
          <span className="font-semibold text-green-800">Security Status: Excellent</span>
        </div>
        <p className="text-sm text-green-700">
          Your wallet meets the highest security standards with quantum-resistant encryption, 
          multi-signature protection, and comprehensive insurance coverage.
        </p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50 py-16">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-100 to-blue-100 px-6 py-3 rounded-full text-purple-700 font-semibold mb-6">
            <ShieldCheckIcon className="w-5 h-5" />
            Military-Grade Security
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Enhanced YNO Coin
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              {' '}Security Suite
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience the most advanced cryptocurrency security platform with quantum-resistant encryption, 
            AI-powered threat detection, and comprehensive biometric authentication.
          </p>
        </motion.div>

        {/* Threat Detection Status */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-12"
        >
          <div className={`p-6 rounded-2xl border-2 ${
            threatDetection.status === 'secure'
              ? 'bg-green-50 border-green-200'
              : threatDetection.status === 'warning'
              ? 'bg-yellow-50 border-yellow-200'
              : 'bg-red-50 border-red-200'
          }`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-xl ${
                  threatDetection.status === 'secure' ? 'bg-green-100' : 'bg-yellow-100'
                }`}>
                  <ShieldCheckIcon className={`w-8 h-8 ${
                    threatDetection.status === 'secure' ? 'text-green-600' : 'text-yellow-600'
                  }`} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    System Status: {threatDetection.status.toUpperCase()}
                  </h3>
                  <p className="text-gray-600">
                    {threatDetection.activeThreats} active threats • {threatDetection.blockedAttempts} blocked attempts
                  </p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-500">Last scan</div>
                <div className="font-semibold text-gray-900">
                  {threatDetection.lastScan.toLocaleTimeString()}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Security Levels */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Choose Your Security Level
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {securityLevels.map((level, index) => renderSecurityLevel(level, index))}
          </div>
        </motion.div>

        {/* Security Features Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {renderBiometricSetup()}
          {renderWalletSecurity()}
        </div>

        {/* Security Audit Log */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-12"
        >
          {renderSecurityAudit()}
        </motion.div>

        {/* Security Recommendations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-3xl p-8 text-white text-center"
        >
          <h3 className="text-3xl font-bold mb-4">Security Recommendations</h3>
          <p className="text-lg opacity-90 mb-6 max-w-3xl mx-auto">
            Stay ahead of threats with our AI-powered security recommendations and real-time monitoring.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: CpuChipIcon,
                title: 'AI Threat Detection',
                description: 'Advanced machine learning algorithms monitor for suspicious activities 24/7'
              },
              {
                icon: LockClosedIcon,
                title: 'Quantum Encryption',
                description: 'Future-proof your assets with quantum-resistant cryptographic protocols'
              },
              {
                icon: ShieldCheckIcon,
                title: 'Multi-Layer Protection',
                description: 'Comprehensive security stack with multiple verification layers'
              }
            ].map((feature, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                <feature.icon className="w-12 h-12 text-white mb-4 mx-auto" />
                <h4 className="text-xl font-semibold mb-2">{feature.title}</h4>
                <p className="text-white/80">{feature.description}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default EnhancedYNOCoinSecurity;