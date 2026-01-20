import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMockData } from '../../context/MockContext';
import { CheckCircle, Camera, Car, ClipboardList, ChevronRight, ChevronLeft, AlertCircle } from 'lucide-react';

const steps = [
    { id: 1, name: 'Dados do Veículo', icon: Car },
    { id: 2, name: 'Fotos', icon: Camera },
    { id: 3, name: 'Vistoria', icon: ClipboardList },
];

const RegisterWizard = () => {
    const navigate = useNavigate();
    const { addCar } = useMockData();
    const [currentStep, setCurrentStep] = useState(1);

    // Form State
    const [formData, setFormData] = useState({
        plate: '',
        model: '',
        year: new Date().getFullYear(),
        km: 0,
        price: 0,
        photos: [] as string[],
        checklist: [] as string[], // Items that are damaged/need attention
    });

    const handleNext = () => {
        if (currentStep < 3) setCurrentStep(c => c + 1);
        else handleSubmit();
    };

    const handleBack = () => {
        if (currentStep > 1) setCurrentStep(c => c - 1);
    };

    const handleSubmit = () => {
        addCar({
            ...formData,
            photos: formData.photos.length > 0 ? formData.photos : ['https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80']
        });
        navigate('/seller/dashboard');
    };

    const MockPhotoUpload = (slot: string) => {
        // In a real app, this would open file dialog
        // Here we just add a mock URL
        const mockUrl = `https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=400&q=80&text=${slot}`;
        setFormData(prev => ({
            ...prev,
            photos: [...prev.photos, mockUrl]
        }));
    };

    const checklistItems = [
        "Pneus desgastados",
        "Riscos na pintura",
        "Amassados na lataria",
        "Barulho no motor",
        "Ar condicionado não gela",
        "Bancos rasgados"
    ];

    const toggleChecklistItem = (item: string) => {
        setFormData(prev => ({
            ...prev,
            checklist: prev.checklist.includes(item)
                ? prev.checklist.filter(i => i !== item)
                : [...prev.checklist, item]
        }));
    };

    return (
        <div className="max-w-3xl mx-auto px-4 py-12">
            {/* Stepper */}
            <div className="flex items-center justify-between mb-12 relative">
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-slate-200 dark:bg-slate-700 -z-10"></div>
                {steps.map((step) => {
                    const Icon = step.icon;
                    const isActive = step.id === currentStep;
                    const isCompleted = step.id < currentStep;

                    return (
                        <div key={step.id} className="flex flex-col items-center bg-white dark:bg-[#111118] px-2">
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-colors ${isActive ? 'border-primary bg-primary text-white' :
                                isCompleted ? 'border-primary bg-green-500 text-white' : 'border-slate-300 bg-white text-slate-400'
                                }`}>
                                {isCompleted ? <CheckCircle className="h-6 w-6" /> : <Icon className="h-5 w-5" />}
                            </div>
                            <span className={`mt-2 text-sm font-medium ${isActive ? 'text-primary' : 'text-slate-500'}`}>
                                {step.name}
                            </span>
                        </div>
                    )
                })}
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 border border-slate-200 dark:border-slate-700 shadow-sm min-h-[400px]">
                {currentStep === 1 && (
                    <div className="space-y-6">
                        <h2 className="text-2xl font-bold">Dados do Veículo</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Placa</label>
                                <input
                                    type="text"
                                    value={formData.plate}
                                    onChange={e => setFormData({ ...formData, plate: e.target.value.toUpperCase() })}
                                    className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 dark:bg-slate-700"
                                    placeholder="ABC-1234"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Modelo</label>
                                <input
                                    type="text"
                                    value={formData.model}
                                    onChange={e => setFormData({ ...formData, model: e.target.value })}
                                    className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 dark:bg-slate-700"
                                    placeholder="Ex: Honda Civic 2.0"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Ano</label>
                                <input
                                    type="number"
                                    value={formData.year}
                                    onChange={e => setFormData({ ...formData, year: Number(e.target.value) })}
                                    className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 dark:bg-slate-700"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Quilometragem</label>
                                <input
                                    type="number"
                                    value={formData.km}
                                    onChange={e => setFormData({ ...formData, km: Number(e.target.value) })}
                                    className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 dark:bg-slate-700"
                                />
                            </div>
                            <div className="col-span-2">
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Preço Desejado (R$)</label>
                                <input
                                    type="number"
                                    value={formData.price}
                                    onChange={e => setFormData({ ...formData, price: Number(e.target.value) })}
                                    className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 dark:bg-slate-700"
                                />
                            </div>
                        </div>
                    </div>
                )}

                {currentStep === 2 && (
                    <div className="space-y-6">
                        <h2 className="text-2xl font-bold">Fotos do Veículo</h2>
                        <p className="text-slate-500">Adicione fotos dos ângulos principais.</p>

                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {['Frente', 'Traseira', 'Lateral Esq', 'Lateral Dir', 'Interior', 'Motor'].map((slot, idx) => (
                                <button
                                    key={slot}
                                    onClick={() => MockPhotoUpload(slot)}
                                    className="aspect-square rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-600 flex flex-col items-center justify-center hover:border-primary hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors relative overflow-hidden group"
                                >
                                    {formData.photos[idx] ? (
                                        <>
                                            <img src={formData.photos[idx]} alt={slot} className="w-full h-full object-cover" />
                                            <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                                <span className="text-white font-bold text-sm">Alterar</span>
                                            </div>
                                        </>
                                    ) : (
                                        <>
                                            <Camera className="h-8 w-8 text-slate-400 mb-2" />
                                            <span className="text-xs font-bold text-slate-500">{slot}</span>
                                        </>
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {currentStep === 3 && (
                    <div className="space-y-6">
                        <h2 className="text-2xl font-bold">Declaração de Avarias</h2>
                        <p className="text-slate-500">Selecione os itens que precisam de atenção. Seja honesto para evitar problemas na vistoria.</p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {checklistItems.map(item => (
                                <div
                                    key={item}
                                    onClick={() => toggleChecklistItem(item)}
                                    className={`p-4 rounded-lg border cursor-pointer flex items-center justify-between transition-all ${formData.checklist.includes(item)
                                        ? 'border-red-500 bg-red-50 dark:bg-red-900/20'
                                        : 'border-slate-200 dark:border-slate-700 hover:border-slate-400'
                                        }`}
                                >
                                    <span className={formData.checklist.includes(item) ? 'font-bold text-red-700 dark:text-red-300' : 'text-slate-700 dark:text-slate-300'}>
                                        {item}
                                    </span>
                                    {formData.checklist.includes(item) && <AlertCircle className="h-5 w-5 text-red-500" />}
                                </div>
                            ))}
                        </div>

                        <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-100 dark:border-blue-800 flex gap-3 mt-6">
                            <AlertCircle className="h-6 w-6 text-blue-600 flex-shrink-0" />
                            <p className="text-sm text-blue-800 dark:text-blue-200">
                                Ao finalizar, seu carro passará por uma validação automática e ficará visível para milhares de lojistas.
                            </p>
                        </div>
                    </div>
                )}

                <div className="flex justify-between mt-8 pt-6 border-t border-slate-100 dark:border-slate-700">
                    <button
                        onClick={handleBack}
                        disabled={currentStep === 1}
                        className={`flex items-center gap-2 px-6 py-2 rounded-lg font-bold transition-colors ${currentStep === 1 ? 'text-slate-300 cursor-not-allowed' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700'
                            }`}
                    >
                        <ChevronLeft className="h-5 w-5" /> Voltar
                    </button>

                    <button
                        onClick={handleNext}
                        className="flex items-center gap-2 bg-primary hover:bg-primary-hover text-white px-8 py-2 rounded-lg font-bold shadow-lg transition-transform active:scale-95"
                    >
                        {currentStep === 3 ? 'Finalizar Cadastro' : 'Próximo'}
                        {currentStep !== 3 && <ChevronRight className="h-5 w-5" />}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default RegisterWizard;
