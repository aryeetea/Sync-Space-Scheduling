import { GlassCard } from './GlassCard';
import { Users, Copy, Check, Plus, LogIn } from 'lucide-react';
import { useState } from 'react';
import backgroundImage from 'figma:asset/d2f09520fc8cbcb89ca77411bd30348fd61b17ed.png';

interface HomePageProps {
  onCreateGroup: (leaderName: string) => void;
  onJoinGroup: (memberName: string, groupCode: string) => void;
}

export function HomePage({ onCreateGroup, onJoinGroup }: HomePageProps) {
  const [name, setName] = useState('');
  const [showJoinModal, setShowJoinModal] = useState(false);
  const [groupCode, setGroupCode] = useState('');

  const handleCreateGroup = () => {
    if (name.trim()) {
      onCreateGroup(name.trim());
    }
  };

  const handleJoinGroup = () => {
    if (name.trim() && groupCode.trim()) {
      onJoinGroup(name.trim(), groupCode.trim());
      setShowJoinModal(false);
    }
  };

  return (
    <div className="min-h-screen w-full relative overflow-hidden">
      {/* Background image */}
      <div 
        className="fixed inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      />
      
      {/* Light overlay to enhance readability while showing the image */}
      <div className="fixed inset-0 bg-slate-950/15" />
      
      {/* Content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center p-6">
        {/* Layered square cards */}
        <div className="relative animate-fade-in">
          {/* Background larger square for layered effect */}
          <div className="absolute inset-0 translate-x-4 translate-y-4 w-[480px] h-[480px] rounded-[3rem] bg-gradient-to-br from-pink-300/10 via-purple-300/10 to-orange-300/10 backdrop-blur-sm border border-white/5 animate-gentle-float" />
          
          {/* Main square card */}
          <div className="relative w-[480px] h-[480px]">
            <GlassCard className="h-full flex flex-col items-center justify-center relative overflow-hidden glass-shimmer animate-breathing-glow">
              {/* Title with shiny crystal effect */}
              <h1 className="crystal-text text-5xl mb-16 tracking-wide animate-slide-up">
                Sync Space
              </h1>
              
              {/* Name input */}
              <div className="w-full max-w-xs mb-8 animate-slide-up animate-delay-200">
                <input
                  type="text"
                  placeholder="your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="hangyaku-font w-full px-6 py-4 bg-white/5 border border-pink-200/20 rounded-2xl text-slate-100 placeholder:text-slate-400/50 focus:outline-none focus:border-pink-300/40 focus:bg-white/10 transition-all text-center text-lg"
                />
              </div>
              
              {/* Buttons */}
              <div className="flex flex-col gap-4 w-full max-w-xs">
                <button
                  onClick={handleCreateGroup}
                  disabled={!name.trim()}
                  className="hangyaku-font flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-pink-400/20 to-purple-400/20 hover:from-pink-400/30 hover:to-purple-400/30 border border-pink-300/30 rounded-2xl text-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-300 text-lg animate-slide-up animate-delay-300"
                >
                  <Plus className="w-5 h-5" />
                  Create Group
                </button>
                
                <button
                  onClick={() => setShowJoinModal(true)}
                  disabled={!name.trim()}
                  className="hangyaku-font flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-400/20 to-cyan-400/20 hover:from-blue-400/30 hover:to-cyan-400/30 border border-blue-300/30 rounded-2xl text-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-300 text-lg animate-slide-up animate-delay-400"
                >
                  <LogIn className="w-5 h-5" />
                  Join Group
                </button>
              </div>
            </GlassCard>
          </div>
        </div>
      </div>

      {/* Join Group Modal */}
      {showJoinModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-950/60 backdrop-blur-sm animate-fade-in">
          <div className="relative animate-slide-up">
            <GlassCard className="w-[400px] relative overflow-hidden glass-shimmer">
              <h2 className="hangyaku-font text-2xl text-slate-100 mb-6 text-center">join a group</h2>
              
              <input
                type="text"
                placeholder="enter group code"
                value={groupCode}
                onChange={(e) => setGroupCode(e.target.value)}
                className="hangyaku-font w-full px-6 py-4 mb-6 bg-white/5 border border-pink-200/20 rounded-2xl text-slate-100 placeholder:text-slate-400/50 focus:outline-none focus:border-pink-300/40 focus:bg-white/10 transition-all text-center text-lg"
              />
              
              <div className="flex gap-3">
                <button
                  onClick={() => setShowJoinModal(false)}
                  className="hangyaku-font flex-1 px-6 py-3 bg-white/5 hover:bg-white/10 border border-slate-300/20 rounded-2xl text-slate-300 transition-all duration-300"
                >
                  cancel
                </button>
                <button
                  onClick={handleJoinGroup}
                  disabled={!groupCode.trim()}
                  className="hangyaku-font flex-1 px-6 py-3 bg-gradient-to-r from-blue-400/20 to-cyan-400/20 hover:from-blue-400/30 hover:to-cyan-400/30 border border-blue-300/30 rounded-2xl text-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-300"
                >
                  join
                </button>
              </div>
            </GlassCard>
          </div>
        </div>
      )}
    </div>
  );
}