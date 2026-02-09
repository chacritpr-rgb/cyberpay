import React, { useState } from 'react';
import { PlayerInfo } from '../types';
import { Loader2, CheckCircle, AlertCircle } from 'lucide-react';

interface PlayerInfoFormProps {
  onValidate: (playerId: string, server?: string) => Promise<boolean>;
  isValidating: boolean;
  error: string | null;
  playerInfo: PlayerInfo | null;
  onNext: () => void;
}

export const PlayerInfoForm: React.FC<PlayerInfoFormProps> = ({
  onValidate,
  isValidating,
  error,
  playerInfo,
  onNext,
}) => {
  const [playerId, setPlayerId] = useState('');
  const [server, setServer] = useState('');
  const [touched, setTouched] = useState(false);

  const handleValidate = async () => {
    if (!playerId.trim()) {
      setTouched(true);
      return;
    }

    const success = await onValidate(playerId, server || undefined);
    if (success) {
      setTouched(false);
    }
  };

  const handleNext = () => {
    if (playerInfo?.isValidated) {
      onNext();
    }
  };

  const isValid = playerInfo?.isValidated && !error;

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-6 text-white">
        <h2 className="text-2xl font-bold mb-2">ขั้นตอนที่ 1: เลือกเกมและ ID</h2>
        <p className="text-blue-100">กรุณากรอก Player ID เพื่อตรวจสอบข้อมูลของคุณ</p>
      </div>

      <div className="space-y-4">
        {/* Player ID Input */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Player ID <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={playerId}
            onChange={(e) => {
              setPlayerId(e.target.value);
              setTouched(false);
            }}
            placeholder="กรอก User ID / Player ID"
            disabled={isValidating}
            className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 disabled:opacity-50 disabled:cursor-not-allowed transition"
          />
          {touched && !playerId.trim() && (
            <p className="text-red-500 text-sm mt-1">โปรดกรอก Player ID</p>
          )}
        </div>

        {/* Server Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Server (ถ้ามี)
          </label>
          <select
            value={server}
            onChange={(e) => setServer(e.target.value)}
            disabled={isValidating}
            className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            <option value="">-- เลือก Server --</option>
            <option value="asia">Asia</option>
            <option value="global">Global</option>
            <option value="sea">Southeast Asia</option>
          </select>
        </div>

        {/* Validate Button */}
        <button
          onClick={handleValidate}
          disabled={isValidating || isValid}
          className="w-full py-3 px-4 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 disabled:from-gray-600 disabled:to-gray-600 text-white font-semibold rounded-lg transition duration-200 flex items-center justify-center gap-2"
        >
          {isValidating ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              กำลังตรวจสอบ...
            </>
          ) : isValid ? (
            <>
              <CheckCircle className="w-5 h-5" />
              ตรวจสอบสำเร็จ
            </>
          ) : (
            'ตรวจสอบ Player ID'
          )}
        </button>

        {/* Validation Result */}
        {isValid && playerInfo && (
          <div className="bg-green-900/20 border border-green-700 rounded-lg p-4 space-y-2">
            <div className="flex items-center gap-2 text-green-400">
              <CheckCircle className="w-5 h-5" />
              <span className="font-semibold">ตรวจสอบสำเร็จ</span>
            </div>
            <div className="space-y-1 text-sm text-gray-300">
              <p>
                <span className="text-gray-400">ชื่อตัวละคร:</span> {playerInfo.nickname}
              </p>
              <p>
                <span className="text-gray-400">Player ID:</span> {playerInfo.playerId}
              </p>
              {playerInfo.server && (
                <p>
                  <span className="text-gray-400">Server:</span> {playerInfo.server}
                </p>
              )}
            </div>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="bg-red-900/20 border border-red-700 rounded-lg p-4 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
            <p className="text-red-400 text-sm">{error}</p>
          </div>
        )}

        {/* Next Button */}
        {isValid && (
          <button
            onClick={handleNext}
            className="w-full py-3 px-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold rounded-lg transition duration-200"
          >
            ถัดไป: เลือกแพ็กเกจ →
          </button>
        )}
      </div>

      {/* Info Box */}
      <div className="bg-blue-900/20 border border-blue-700 rounded-lg p-4">
        <p className="text-sm text-gray-300">
          💡 <span className="text-blue-300 font-semibold">เคล็ดลับ:</span> ตรวจสอบให้แน่ใจว่า Player ID ถูกต้อง เพื่อให้เงินเข้าบัญชีที่ถูกต้อง
        </p>
      </div>
    </div>
  );
};
