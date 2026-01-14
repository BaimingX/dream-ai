import React from 'react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const menuItems = [
    { icon: '🌙', label: '我的梦境日志' },
    { icon: '🗺️', label: '潜意识地图' },
    { icon: '📊', label: '情绪分析报告' },
    { icon: '🔮', label: '每日运势' },
    { icon: '⚙️', label: '设置' },
  ];

  return (
    <>
      {/* Backdrop for mobile */}
      <div 
        className={`fixed inset-0 bg-black/20 backdrop-blur-sm z-40 transition-opacity duration-300 md:hidden ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />

      {/* Sidebar Panel */}
      <div 
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white/80 backdrop-blur-xl border-r border-gray-200 shadow-xl transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 md:static md:shadow-none`}
      >
        <div className="h-full flex flex-col">
          {/* Header */}
          <div className="h-16 flex items-center justify-between px-6 border-b border-gray-200/50">
            <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent">
              功能地图
            </span>
            <button onClick={onClose} className="md:hidden text-gray-500">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto py-4">
            <div className="px-4 mb-6">
              <div className="p-4 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl text-white shadow-lg">
                <h3 className="font-semibold text-lg mb-1">本周梦境</h3>
                <p className="text-indigo-100 text-sm">已记录 3 个梦</p>
                <div className="mt-3 flex -space-x-2">
                   {[1,2,3].map(i => (
                     <div key={i} className="w-8 h-8 rounded-full border-2 border-indigo-500 bg-indigo-300 flex items-center justify-center text-xs">
                        😴
                     </div>
                   ))}
                </div>
              </div>
            </div>

            <nav className="space-y-1 px-2">
              {menuItems.map((item, index) => (
                <button 
                  key={index}
                  className="w-full flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-gray-100/50 rounded-xl transition-colors text-left"
                >
                  <span className="text-xl">{item.icon}</span>
                  <span className="font-medium">{item.label}</span>
                </button>
              ))}
            </nav>
          </div>
          
          <div className="p-4 border-t border-gray-200/50">
            <p className="text-xs text-center text-gray-400">DreamWhisper v1.0</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;