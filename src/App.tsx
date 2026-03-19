import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Plus, 
  Download, 
  Eye, 
  Edit2, 
  Trash2, 
  ChevronRight, 
  LayoutDashboard, 
  Truck, 
  ClipboardCheck,
  Menu,
  Bell,
  User,
  ChevronDown,
  Filter,
  RefreshCw,
  Upload
} from 'lucide-react';
import { format } from 'date-fns';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';
import { Modal } from './components/Modal';
import { CategoryLevel, InspectionType } from './types';

// Mock Data
const INITIAL_DATA: InspectionType[] = [
  {
    id: '1',
    level: '一级分类',
    level1: '安全巡检',
    createUser: '管理员',
    createTime: '2024-03-10 10:00:00',
    updateUser: '管理员',
    updateTime: '2024-03-10 10:00:00',
  },
  {
    id: '2',
    level: '二级分类',
    level1: '安全巡检',
    level2: '消防设施检查',
    createUser: '管理员',
    createTime: '2024-03-11 14:30:00',
    updateUser: '管理员',
    updateTime: '2024-03-11 14:30:00',
  },
  {
    id: '3',
    level: '一级分类',
    level1: '环境巡检',
    createUser: '管理员',
    createTime: '2024-03-12 09:15:00',
    updateUser: '管理员',
    updateTime: '2024-03-12 09:15:00',
  },
];

export default function App() {
  const [data, setData] = useState<InspectionType[]>(INITIAL_DATA);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  
  // Search States
  const [searchLevel, setSearchLevel] = useState<CategoryLevel | ''>('');
  const [searchLevel1, setSearchLevel1] = useState('');
  const [searchLevel2, setSearchLevel2] = useState('');

  // Modal States
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<InspectionType | null>(null);

  // Form States
  const [formLevel, setFormLevel] = useState<CategoryLevel>('一级分类');
  const [formLevel1, setFormLevel1] = useState('');
  const [formLevel2, setFormLevel2] = useState('');
  const [formError, setFormError] = useState('');

  // Dropdown Options
  const level1Options = useMemo(() => {
    return Array.from(new Set(data.map(item => item.level1)));
  }, [data]);

  const level2Options = useMemo(() => {
    if (!searchLevel1) return [];
    return Array.from(new Set(data.filter(item => item.level1 === searchLevel1 && item.level2).map(item => item.level2!)));
  }, [data, searchLevel1]);

  // Filtered Data
  const filteredData = useMemo(() => {
    return data.filter(item => {
      const matchLevel = !searchLevel || item.level === searchLevel;
      const matchLevel1 = !searchLevel1 || item.level1 === searchLevel1;
      const matchLevel2 = !searchLevel2 || item.level2 === searchLevel2;
      return matchLevel && matchLevel1 && matchLevel2;
    });
  }, [data, searchLevel, searchLevel1, searchLevel2]);

  const resetSearch = () => {
    setSearchLevel('');
    setSearchLevel1('');
    setSearchLevel2('');
  };

  const handleAdd = () => {
    setFormLevel('一级分类');
    setFormLevel1('');
    setFormLevel2('');
    setFormError('');
    setIsAddModalOpen(true);
  };

  const handleSaveAdd = () => {
    if (formLevel === '一级分类') {
      if (!formLevel1) return setFormError('请输入一级分类');
      const exists = data.find(item => item.level === '一级分类' && item.level1 === formLevel1);
      if (exists) return setFormError('分类已存在');
    } else {
      if (!formLevel1) return setFormError('请选择一级分类');
      if (!formLevel2) return setFormError('请输入二级分类');
      const exists = data.find(item => item.level === '二级分类' && item.level1 === formLevel1 && item.level2 === formLevel2);
      if (exists) return setFormError('分类已存在');
    }

    const newItem: InspectionType = {
      id: Math.random().toString(36).substr(2, 9),
      level: formLevel,
      level1: formLevel1,
      level2: formLevel === '二级分类' ? formLevel2 : undefined,
      createUser: '当前用户',
      createTime: format(new Date(), 'yyyy-MM-dd HH:mm:ss'),
      updateUser: '当前用户',
      updateTime: format(new Date(), 'yyyy-MM-dd HH:mm:ss'),
    };

    setData([newItem, ...data]);
    setIsAddModalOpen(false);
  };

  const handleView = (item: InspectionType) => {
    setSelectedItem(item);
    setIsViewModalOpen(true);
  };

  const handleEdit = (item: InspectionType) => {
    setSelectedItem(item);
    setFormLevel(item.level);
    setFormLevel1(item.level1);
    setFormLevel2(item.level2 || '');
    setFormError('');
    setIsEditModalOpen(true);
  };

  const handleSaveEdit = () => {
    if (!selectedItem) return;

    if (formLevel === '一级分类') {
      if (!formLevel1) return setFormError('请输入一级分类');
      const exists = data.find(item => item.id !== selectedItem.id && item.level === '一级分类' && item.level1 === formLevel1);
      if (exists) return setFormError('分类已存在');
    } else {
      if (!formLevel1) return setFormError('请选择一级分类');
      if (!formLevel2) return setFormError('请输入二级分类');
      const exists = data.find(item => item.id !== selectedItem.id && item.level === '二级分类' && item.level1 === formLevel1 && item.level2 === formLevel2);
      if (exists) return setFormError('分类已存在');
    }

    setData(data.map(item => item.id === selectedItem.id ? {
      ...item,
      level: formLevel,
      level1: formLevel1,
      level2: formLevel === '二级分类' ? formLevel2 : undefined,
      updateUser: '当前用户',
      updateTime: format(new Date(), 'yyyy-MM-dd HH:mm:ss'),
    } : item));
    setIsEditModalOpen(false);
  };

  const handleImport = () => {
    setIsImportModalOpen(true);
  };

  return (
    <div className="flex h-screen w-full bg-zinc-50 font-sans text-zinc-900">
      {/* Sidebar */}
      <aside className={cn(
        "flex flex-col border-r border-zinc-200 bg-white transition-all duration-300",
        sidebarOpen ? "w-64" : "w-20"
      )}>
        <div className="flex h-16 items-center gap-3 px-6 border-b border-zinc-100">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-lg shadow-indigo-200">
            <Truck size={18} />
          </div>
          {sidebarOpen && <span className="text-lg font-bold tracking-tight">SCM System</span>}
        </div>

        <nav className="flex-1 space-y-1 p-4">
          <NavItem icon={<LayoutDashboard size={20} />} label="仪表盘" active={false} collapsed={!sidebarOpen} />
          <div className="py-2">
            <div className={cn("px-2 text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2", !sidebarOpen && "text-center")}>
              {sidebarOpen ? "物流管理" : "物流"}
            </div>
            <NavItem icon={<ClipboardCheck size={20} />} label="巡检类型" active={true} collapsed={!sidebarOpen} />
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex flex-1 flex-col overflow-hidden">
        {/* Header */}
        <header className="flex h-16 items-center justify-between border-b border-zinc-200 bg-white px-8">
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="rounded-lg p-2 text-zinc-500 hover:bg-zinc-100 transition-colors"
          >
            <Menu size={20} />
          </button>

          <div className="flex items-center gap-6">
            <button className="relative text-zinc-500 hover:text-zinc-900 transition-colors">
              <Bell size={20} />
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">3</span>
            </button>
            <div className="flex items-center gap-3 border-l border-zinc-200 pl-6">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
                <User size={18} />
              </div>
              <div className="hidden flex-col sm:flex">
                <span className="text-sm font-semibold leading-none">管理员</span>
                <span className="text-xs text-zinc-500 mt-1">系统管理员</span>
              </div>
              <ChevronDown size={16} className="text-zinc-400" />
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto p-8">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-zinc-900">巡检类型管理</h1>
              <p className="mt-1 text-sm text-zinc-500">管理物流过程中的各类巡检标准与分类层级</p>
            </div>
            <div className="flex gap-3">
              <button 
                onClick={handleImport}
                className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-700 shadow-sm hover:bg-zinc-50 transition-all active:scale-95"
              >
                <Upload size={18} />
                导入
              </button>
              <button 
                onClick={handleAdd}
                className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all active:scale-95"
              >
                <Plus size={18} />
                新增分类
              </button>
            </div>
          </div>

          {/* Search Bar */}
          <div className="mb-6 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:grid-cols-4">
              <div className="space-y-2">
                <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">分类等级</label>
                <select 
                  value={searchLevel}
                  onChange={(e) => setSearchLevel(e.target.value as CategoryLevel | '')}
                  className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
                >
                  <option value="">全部</option>
                  <option value="一级分类">一级分类</option>
                  <option value="二级分类">二级分类</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">一级分类</label>
                <select 
                  value={searchLevel1}
                  onChange={(e) => {
                    setSearchLevel1(e.target.value);
                    setSearchLevel2('');
                  }}
                  className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
                >
                  <option value="">全部</option>
                  {level1Options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">二级分类</label>
                <select 
                  value={searchLevel2}
                  disabled={!searchLevel1}
                  onChange={(e) => setSearchLevel2(e.target.value)}
                  className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <option value="">全部</option>
                  {level2Options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>
              </div>
              <div className="flex items-end gap-3">
                <button 
                  onClick={resetSearch}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white py-2.5 text-sm font-semibold text-zinc-700 hover:bg-zinc-50 transition-all"
                >
                  <RefreshCw size={18} />
                  重置
                </button>
                <button className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-zinc-900 py-2.5 text-sm font-semibold text-white hover:bg-zinc-800 transition-all">
                  <Search size={18} />
                  查询
                </button>
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="rounded-2xl border border-zinc-200 bg-white shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-zinc-100 bg-zinc-50/50">
                    <th className="px-6 py-4 font-semibold text-zinc-500">分类等级</th>
                    <th className="px-6 py-4 font-semibold text-zinc-500">一级分类</th>
                    <th className="px-6 py-4 font-semibold text-zinc-500">二级分类</th>
                    <th className="px-6 py-4 font-semibold text-zinc-500">创建用户</th>
                    <th className="px-6 py-4 font-semibold text-zinc-500">创建时间</th>
                    <th className="px-6 py-4 font-semibold text-zinc-500">编辑用户</th>
                    <th className="px-6 py-4 font-semibold text-zinc-500">编辑时间</th>
                    <th className="px-6 py-4 font-semibold text-zinc-500 text-center">操作</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100">
                  {filteredData.map((item) => (
                    <tr key={item.id} className="hover:bg-zinc-50/50 transition-colors group">
                      <td className="px-6 py-4">
                        <span className={cn(
                          "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
                          item.level === '一级分类' ? "bg-indigo-50 text-indigo-700" : "bg-emerald-50 text-emerald-700"
                        )}>
                          {item.level}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-medium text-zinc-900">{item.level1}</td>
                      <td className="px-6 py-4 text-zinc-500">{item.level2 || '-'}</td>
                      <td className="px-6 py-4 text-zinc-600">{item.createUser}</td>
                      <td className="px-6 py-4 text-zinc-500 text-xs">{item.createTime}</td>
                      <td className="px-6 py-4 text-zinc-600">{item.updateUser}</td>
                      <td className="px-6 py-4 text-zinc-500 text-xs">{item.updateTime}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-center gap-2">
                          <button 
                            onClick={() => handleView(item)}
                            className="rounded-lg p-2 text-zinc-400 hover:bg-indigo-50 hover:text-indigo-600 transition-all"
                            title="查看"
                          >
                            <Eye size={18} />
                          </button>
                          <button 
                            onClick={() => handleEdit(item)}
                            className="rounded-lg p-2 text-zinc-400 hover:bg-amber-50 hover:text-amber-600 transition-all"
                            title="编辑"
                          >
                            <Edit2 size={18} />
                          </button>
                          <button 
                            onClick={() => {
                              if (window.confirm('确定要删除该分类吗？')) {
                                setData(data.filter(d => d.id !== item.id));
                              }
                            }}
                            className="rounded-lg p-2 text-zinc-400 hover:bg-red-50 hover:text-red-600 transition-all"
                            title="删除"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {filteredData.length === 0 && (
              <div className="flex flex-col items-center justify-center py-20 text-zinc-400">
                <Search size={48} strokeWidth={1} className="mb-4 opacity-20" />
                <p>暂无相关分类数据</p>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Add Modal */}
      <Modal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
        title="新增巡检分类"
        footer={
          <>
            <button 
              onClick={() => setIsAddModalOpen(false)}
              className="rounded-xl px-4 py-2 text-sm font-semibold text-zinc-600 hover:bg-zinc-100 transition-colors"
            >
              取消
            </button>
            <button 
              onClick={handleSaveAdd}
              className="rounded-xl bg-indigo-600 px-6 py-2 text-sm font-semibold text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all"
            >
              提交
            </button>
          </>
        }
      >
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-zinc-700">分类等级</label>
            <div className="flex gap-4">
              {['一级分类', '二级分类'].map((lvl) => (
                <label key={lvl} className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border border-zinc-200 p-3 transition-all has-[:checked]:border-indigo-600 has-[:checked]:bg-indigo-50/50 has-[:checked]:text-indigo-600">
                  <input 
                    type="radio" 
                    name="level" 
                    className="hidden" 
                    checked={formLevel === lvl}
                    onChange={() => {
                      setFormLevel(lvl as CategoryLevel);
                      setFormError('');
                    }}
                  />
                  <span className="text-sm font-medium">{lvl}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-zinc-700">一级分类</label>
            {formLevel === '一级分类' ? (
              <input 
                type="text"
                maxLength={20}
                value={formLevel1}
                onChange={(e) => setFormLevel1(e.target.value)}
                placeholder="请输入一级分类名称 (限20字符)"
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
              />
            ) : (
              <select 
                value={formLevel1}
                onChange={(e) => setFormLevel1(e.target.value)}
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
              >
                <option value="">请选择一级分类</option>
                {level1Options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
              </select>
            )}
          </div>

          {formLevel === '二级分类' && formLevel1 && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-2"
            >
              <label className="text-sm font-semibold text-zinc-700">二级分类</label>
              <input 
                type="text"
                maxLength={50}
                value={formLevel2}
                onChange={(e) => setFormLevel2(e.target.value)}
                placeholder="请输入二级分类名称 (限50字符)"
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
              />
            </motion.div>
          )}

          {formError && (
            <p className="text-sm font-medium text-red-500">{formError}</p>
          )}
        </div>
      </Modal>

      {/* View Modal */}
      <Modal 
        isOpen={isViewModalOpen} 
        onClose={() => setIsViewModalOpen(false)} 
        title="查看详情"
      >
        {selectedItem && (
          <div className="space-y-4">
            <DetailItem label="分类等级" value={selectedItem.level} />
            <DetailItem label="一级分类" value={selectedItem.level1} />
            {selectedItem.level === '二级分类' && (
              <DetailItem label="二级分类" value={selectedItem.level2 || '-'} />
            )}
            <div className="pt-4 border-t border-zinc-100 mt-4 space-y-4">
              <DetailItem label="创建用户" value={selectedItem.createUser} />
              <DetailItem label="创建时间" value={selectedItem.createTime} />
              <DetailItem label="编辑用户" value={selectedItem.updateUser} />
              <DetailItem label="编辑时间" value={selectedItem.updateTime} />
            </div>
          </div>
        )}
      </Modal>

      {/* Edit Modal */}
      <Modal 
        isOpen={isEditModalOpen} 
        onClose={() => setIsEditModalOpen(false)} 
        title="编辑分类"
        footer={
          <>
            <button 
              onClick={() => setIsEditModalOpen(false)}
              className="rounded-xl px-4 py-2 text-sm font-semibold text-zinc-600 hover:bg-zinc-100 transition-colors"
            >
              取消
            </button>
            <button 
              onClick={handleSaveEdit}
              className="rounded-xl bg-indigo-600 px-6 py-2 text-sm font-semibold text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all"
            >
              保存修改
            </button>
          </>
        }
      >
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-zinc-700">分类等级</label>
            <input 
              type="text" 
              disabled 
              value={formLevel}
              className="w-full rounded-xl border border-zinc-200 bg-zinc-100 px-4 py-2.5 text-sm text-zinc-500 cursor-not-allowed"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-zinc-700">一级分类</label>
            <input 
              type="text"
              maxLength={20}
              value={formLevel1}
              disabled={formLevel === '二级分类'}
              onChange={(e) => setFormLevel1(e.target.value)}
              className={cn(
                "w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all",
                formLevel === '二级分类' && "bg-zinc-100 text-zinc-500 cursor-not-allowed"
              )}
            />
          </div>

          {formLevel === '二级分类' && (
            <div className="space-y-2">
              <label className="text-sm font-semibold text-zinc-700">二级分类</label>
              <input 
                type="text"
                maxLength={50}
                value={formLevel2}
                onChange={(e) => setFormLevel2(e.target.value)}
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
              />
            </div>
          )}

          {formError && (
            <p className="text-sm font-medium text-red-500">{formError}</p>
          )}
        </div>
      </Modal>

      {/* Import Modal */}
      <Modal 
        isOpen={isImportModalOpen} 
        onClose={() => setIsImportModalOpen(false)} 
        title="导入分类数据"
        footer={
          <button 
            onClick={() => setIsImportModalOpen(false)}
            className="rounded-xl bg-indigo-600 px-6 py-2 text-sm font-semibold text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all"
          >
            完成
          </button>
        }
      >
        <div className="space-y-6">
          <div className="rounded-xl border-2 border-dashed border-zinc-200 p-10 text-center hover:border-indigo-400 transition-colors cursor-pointer">
            <Upload size={40} className="mx-auto mb-4 text-zinc-300" />
            <p className="text-sm font-medium text-zinc-900">点击或拖拽文件到此处上传</p>
            <p className="mt-1 text-xs text-zinc-500">仅支持 .xlsx, .xls 格式文件</p>
          </div>
          
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-zinc-900">导入说明</h4>
            <ul className="list-disc pl-5 space-y-1 text-xs text-zinc-500">
              <li>请下载并使用系统提供的 <span className="text-indigo-600 font-medium cursor-pointer hover:underline">导入模板</span></li>
              <li>分类等级为一级分类时，一级分类必须有值</li>
              <li>分类等级为二级分类时，一级分类和二级分类必须有值</li>
              <li>系统会自动校验分类是否已存在，重复数据将跳过</li>
            </ul>
          </div>
        </div>
      </Modal>
    </div>
  );
}

function NavItem({ icon, label, active, collapsed }: { icon: React.ReactNode, label: string, active: boolean, collapsed: boolean }) {
  return (
    <button className={cn(
      "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 transition-all active:scale-95",
      active ? "bg-indigo-50 text-indigo-600" : "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900",
      collapsed && "justify-center px-0"
    )}>
      {icon}
      {!collapsed && <span className="text-sm font-medium">{label}</span>}
      {!collapsed && active && <ChevronRight size={16} className="ml-auto opacity-50" />}
    </button>
  );
}

function DetailItem({ label, value }: { label: string, value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-zinc-500">{label}</span>
      <span className="text-sm font-medium text-zinc-900">{value}</span>
    </div>
  );
}
