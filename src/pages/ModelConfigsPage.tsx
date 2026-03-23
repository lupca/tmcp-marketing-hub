import { useEffect, useState } from 'react';
import pb from '../lib/pocketbase';
import { useWorkspace } from '../contexts/WorkspaceContext';
import { useToast } from '../components/Toast';
import Modal from '../components/Modal';
import ConfirmDialog from '../components/ConfirmDialog';
import { Plus, Edit2, Trash2, Cpu, Star } from 'lucide-react';
import { LlmConfig, LlmProvider } from '../models/schema';

const PROVIDERS: { value: LlmProvider; label: string }[] = [
    { value: 'gemini', label: 'Google Gemini' },
    { value: 'ollama', label: 'Ollama (Local)' },
];

const DEFAULT_MODELS: Record<LlmProvider, string> = {
    gemini: 'gemini-2.0-flash',
    ollama: 'qwen3:4b-instruct-2507-q4_K_M',
};

export default function ModelConfigsPage() {
    const { currentWorkspace } = useWorkspace();
    const [items, setItems] = useState<LlmConfig[]>([]);
    const [loading, setLoading] = useState(true);
    const [modal, setModal] = useState<'create' | 'edit' | null>(null);
    const [deleteId, setDeleteId] = useState<string | null>(null);
    const [editId, setEditId] = useState<string | null>(null);

    const emptyForm = {
        provider: 'gemini' as LlmProvider,
        model_name: DEFAULT_MODELS.gemini,
        api_key: '',
        base_url: '',
        is_default: false,
    };
    const [form, setForm] = useState(emptyForm);

    const toast = useToast();

    const load = async () => {
        if (!currentWorkspace) return;
        setLoading(true);
        try {
            const res = await pb.collection('llm_configs').getList<LlmConfig>(1, 200, {
                filter: `workspace_id = "${currentWorkspace.id}"`,
                sort: '-is_default',
            });
            setItems(res.items);
        } catch (e: any) {
            // If the collection doesn't exist yet, just show empty state
            if (e?.message?.includes('Missing collection') || e?.status === 404) {
                setItems([]);
            } else {
                toast.show(e.message, 'error');
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { load(); }, [currentWorkspace?.id]);

    const openCreate = () => {
        setForm(emptyForm);
        setEditId(null);
        setModal('create');
    };

    const openEdit = (item: LlmConfig) => {
        setForm({
            provider: item.provider,
            model_name: item.model_name || '',
            api_key: item.api_key || '',
            base_url: item.base_url || '',
            is_default: item.is_default || false,
        });
        setEditId(item.id);
        setModal('edit');
    };

    const handleProviderChange = (provider: LlmProvider) => {
        setForm(f => ({
            ...f,
            provider,
            model_name: DEFAULT_MODELS[provider],
            api_key: provider === 'gemini' ? f.api_key : '',
            base_url: provider === 'ollama' ? (f.base_url || 'http://localhost:11434') : '',
        }));
    };

    const handleSave = async () => {
        if (!currentWorkspace) return;
        if (!form.model_name.trim()) {
            toast.show('Model name is required', 'error');
            return;
        }
        if (form.provider === 'gemini' && !form.api_key.trim()) {
            toast.show('API Key is required for Gemini', 'error');
            return;
        }
        if (form.provider === 'ollama' && !form.base_url.trim()) {
            toast.show('Base URL is required for Ollama', 'error');
            return;
        }

        try {
            const body: any = {
                workspace_id: currentWorkspace.id,
                provider: form.provider,
                model_name: form.model_name,
                api_key: form.provider === 'gemini' ? form.api_key : '',
                base_url: form.provider === 'ollama' ? form.base_url : '',
                is_default: form.is_default,
            };

            if (modal === 'edit' && editId) {
                await pb.collection('llm_configs').update(editId, body);
                toast.show('Model config updated!', 'success');
            } else {
                await pb.collection('llm_configs').create(body);
                toast.show('Model config created!', 'success');
            }
            setModal(null);
            load();
        } catch (e: any) {
            toast.show(e.message, 'error');
        }
    };

    const handleDelete = async () => {
        if (!deleteId) return;
        try {
            await pb.collection('llm_configs').delete(deleteId);
            toast.show('Model config deleted', 'success');
            setDeleteId(null);
            load();
        } catch (e: any) {
            toast.show(e.message, 'error');
        }
    };

    const handleSetDefault = async (item: LlmConfig) => {
        if (!currentWorkspace) return;
        try {
            // Unset all other defaults first
            for (const other of items.filter(i => i.is_default && i.id !== item.id)) {
                await pb.collection('llm_configs').update(other.id, { is_default: false });
            }
            await pb.collection('llm_configs').update(item.id, { is_default: true });
            toast.show(`${item.model_name} set as default`, 'success');
            load();
        } catch (e: any) {
            toast.show(e.message, 'error');
        }
    };

    const getProviderLabel = (provider: LlmProvider) => {
        return PROVIDERS.find(p => p.value === provider)?.label || provider;
    };

    const getProviderBadgeClass = (provider: LlmProvider) => {
        return provider === 'gemini'
            ? 'bg-blue-50 text-blue-700 border-blue-200'
            : 'bg-green-50 text-green-700 border-green-200';
    };

    return (
        <div className="space-y-6">
            <div className="glass-panel rounded-xl overflow-hidden">
                <div className="p-6 border-b border-glass-border flex flex-col sm:flex-row justify-between items-center gap-4">
                    <div>
                        <h2 className="text-xl font-bold text-white text-glow tracking-wide">AI Models</h2>
                        <p className="text-sm text-gray-400 mt-1">Configure LLM models for your agents</p>
                    </div>
                    <button className="flex items-center gap-2 px-4 py-2 bg-blue-600/80 text-white rounded-lg hover:bg-blue-500 transition-colors shadow-lg" onClick={openCreate}>
                        <Plus size={18} /> <span className="hidden sm:inline">Add Model</span>
                    </button>
                </div>

                {loading ? (
                    <div className="flex justify-center p-12">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                    </div>
                ) : items.length === 0 ? (
                    <div className="flex flex-col items-center justify-center p-16 text-center text-gray-400">
                        <Cpu size={48} className="mb-4 text-gray-500" />
                        <h3 className="text-lg font-medium text-gray-200">No models configured</h3>
                        <p>Add your first AI model to get started. Your agents will use it for content generation.</p>
                    </div>
                ) : (
                    <div className="divide-y divide-glass-border">
                        {items.map(item => (
                            <div key={item.id} className="p-6 hover:bg-white/5 flex items-center justify-between gap-4 transition-colors">
                                <div className="flex items-center gap-4 flex-1 min-w-0">
                                    <div className={`flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center ${item.provider === 'gemini' ? 'bg-blue-500/10' : 'bg-green-500/10'}`}>
                                        <Cpu size={20} className={item.provider === 'gemini' ? 'text-blue-400' : 'text-green-400'} />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <div className="flex items-center gap-2">
                                            <span className="text-sm font-medium text-white truncate">{item.model_name}</span>
                                            {item.is_default && (
                                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-yellow-500/10 text-yellow-400 border border-yellow-500/20">
                                                    <Star size={10} /> Default
                                                </span>
                                            )}
                                        </div>
                                        <div className="flex items-center gap-2 mt-1">
                                            <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase border ${getProviderBadgeClass(item.provider)}`}>
                                                {getProviderLabel(item.provider)}
                                            </span>
                                            {item.provider === 'ollama' && item.base_url && (
                                                <span className="text-xs text-gray-500 truncate">{item.base_url}</span>
                                            )}
                                            {item.provider === 'gemini' && item.api_key && (
                                                <span className="text-xs text-gray-500">Key: ••••{item.api_key.slice(-4)}</span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 flex-shrink-0">
                                    {!item.is_default && (
                                        <button title="Set as default" className="text-gray-500 hover:text-yellow-400 p-1.5 rounded-lg hover:bg-white/5 transition-colors" onClick={() => handleSetDefault(item)}>
                                            <Star size={16} />
                                        </button>
                                    )}
                                    <button title="Edit" className="text-gray-500 hover:text-blue-400 p-1.5 rounded-lg hover:bg-white/5 transition-colors" onClick={() => openEdit(item)}>
                                        <Edit2 size={16} />
                                    </button>
                                    <button title="Delete" className="text-gray-500 hover:text-red-400 p-1.5 rounded-lg hover:bg-white/5 transition-colors" onClick={() => setDeleteId(item.id)}>
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {modal && (
                <Modal
                    title={modal === 'edit' ? 'Edit Model Config' : 'Add Model Config'}
                    onClose={() => setModal(null)}
                    footer={
                        <div className="flex justify-end gap-3 pt-4 border-t border-glass-border">
                            <button className="px-4 py-2 text-sm font-medium text-gray-300 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-colors" onClick={() => setModal(null)}>Cancel</button>
                            <button className="px-4 py-2 text-sm font-medium text-white bg-blue-600/80 rounded-lg hover:bg-blue-500 transition-colors shadow-lg" onClick={handleSave}>Save</button>
                        </div>
                    }
                >
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-1 tracking-wide">Provider *</label>
                            <select
                                className="w-full px-3 py-2 border border-glass-border rounded-lg bg-black/20 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-white transition-colors"
                                value={form.provider}
                                onChange={e => handleProviderChange(e.target.value as LlmProvider)}
                            >
                                {PROVIDERS.map(p => (
                                    <option key={p.value} value={p.value} className="bg-slate-900">{p.label}</option>
                                ))}
                            </select>
                        </div>
                        
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-1 tracking-wide">Model Name *</label>
                            <input
                                className="w-full px-3 py-2 border border-glass-border rounded-lg bg-black/20 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-white placeholder-gray-500 transition-colors"
                                value={form.model_name}
                                onChange={e => setForm({ ...form, model_name: e.target.value })}
                                placeholder={form.provider === 'gemini' ? 'e.g., gemini-2.0-flash' : 'e.g., qwen3:4b'}
                            />
                        </div>

                        {form.provider === 'gemini' && (
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-1 tracking-wide">API Key *</label>
                                <input
                                    type="password"
                                    className="w-full px-3 py-2 border border-glass-border rounded-lg bg-black/20 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-white placeholder-gray-500 transition-colors"
                                    value={form.api_key}
                                    onChange={e => setForm({ ...form, api_key: e.target.value })}
                                    placeholder="AIza..."
                                />
                                <p className="mt-1 text-xs text-gray-500">Your API key is stored securely and never displayed in full.</p>
                            </div>
                        )}

                        {form.provider === 'ollama' && (
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-1 tracking-wide">Server URL *</label>
                                <input
                                    className="w-full px-3 py-2 border border-glass-border rounded-lg bg-black/20 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-white placeholder-gray-500 transition-colors"
                                    value={form.base_url}
                                    onChange={e => setForm({ ...form, base_url: e.target.value })}
                                    placeholder="http://192.168.1.6:11434"
                                />
                                <p className="mt-1 text-xs text-gray-500">URL of your Ollama server.</p>
                            </div>
                        )}

                        <div className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                id="is_default"
                                className="h-4 w-4 rounded border-glass-border bg-black/20 text-blue-600 focus:ring-blue-500"
                                checked={form.is_default}
                                onChange={e => setForm({ ...form, is_default: e.target.checked })}
                            />
                            <label htmlFor="is_default" className="text-sm text-gray-300">Set as default model for agents</label>
                        </div>
                    </div>
                </Modal>
            )}

            {deleteId && <ConfirmDialog message="Delete this model config?" onConfirm={handleDelete} onCancel={() => setDeleteId(null)} />}
        </div>
    );
}
