import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useMockData } from '../../context/MockContext';
import { Send, Lock, AlertTriangle, ShieldAlert } from 'lucide-react';

interface Message {
    id: number;
    senderId: string;
    text: string;
    blocked?: boolean;
}

const ChatView = () => {
    const { offerId } = useParams();
    const navigate = useNavigate();
    const { offers, user, cars } = useMockData();
    const offer = offers.find(o => o.id === offerId);
    const car = cars.find(c => c.id === offer?.carId);

    const [messages, setMessages] = useState<Message[]>([
        { id: 1, senderId: 'system', text: 'Chat iniciado. Negocie detalhes do veículo aqui. A troca de contatos é proibida.' }
    ]);
    const [inputText, setInputText] = useState('');
    const [showBlockAlert, setShowBlockAlert] = useState(false);

    useEffect(() => {
        if (offer?.status === 'accepted') {
            // Automatically redirect to checkout if accepted? Or show button?
            // Requirement: "chat trava e direciona para o Checkout"
            // We'll show a Locked state with button.
        }
    }, [offer]);

    if (!offer || !car) return <div>Conversa não encontrada</div>;

    const isSeller = user?.role === 'seller';
    const otherName = isSeller ? offer.dealerName : 'Proprietário';

    const validateMessage = (text: string) => {
        // Simple regex for phones and emails
        const phoneRegex = /\b(?:\+?55\s?)?(?:\(?\d{2}\)?\s?)?9?\d{4}[-.\s]?\d{4}\b/g;
        const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;

        if (phoneRegex.test(text) || emailRegex.test(text) || text.includes('@') || text.includes('gmail') || text.includes('hotmail')) {
            return false;
        }
        return true;
    };

    const handleSend = () => {
        if (!inputText.trim()) return;

        if (!validateMessage(inputText)) {
            setShowBlockAlert(true);
            // Simulate blocked message
            const blockedMsg: Message = {
                id: Date.now(),
                senderId: user?.id || 'me',
                text: 'Mensagem bloqueada pelo sistema de segurança.',
                blocked: true
            };
            setMessages(prev => [...prev, blockedMsg]);
            setInputText('');
            return;
        }

        const newMsg: Message = {
            id: Date.now(),
            senderId: user?.id || 'me',
            text: inputText
        };

        setMessages(prev => [...prev, newMsg]);
        setInputText('');
        setShowBlockAlert(false);

        // Mock reply
        setTimeout(() => {
            setMessages(prev => [...prev, {
                id: Date.now() + 1,
                senderId: 'other',
                text: 'Ok, entendi. Podemos prosseguir com o pagamento pelo app?'
            }]);
        }, 2000);
    };

    return (
        <div className="max-w-4xl mx-auto px-4 py-8 h-[calc(100vh-80px)] flex flex-col">
            {/* Header */}
            <div className="bg-white dark:bg-slate-800 p-4 rounded-t-xl border-b border-slate-200 dark:border-slate-700 flex justify-between items-center shadow-sm">
                <div>
                    <h2 className="font-bold text-lg">{car.model}</h2>
                    <p className="text-sm text-slate-500">Negociando com {otherName}</p>
                </div>
                <div className="text-right">
                    <p className="text-xs text-slate-500">Oferta Atual</p>
                    <p className="font-bold text-green-600">R$ {offer.amount.toLocaleString()}</p>
                </div>
            </div>

            {offer.status === 'accepted' ? (
                <div className="flex-grow bg-slate-100 dark:bg-slate-900 flex flex-col items-center justify-center p-8 gap-6">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-2">
                        <Lock className="h-10 w-10" />
                    </div>
                    <h2 className="text-2xl font-bold text-center">Negócio Fechado!</h2>
                    <p className="text-center text-slate-600 max-w-md">
                        O chat foi finalizado. Para liberar os dados de contato e agendar a entrega, realize o pagamento da taxa de sucesso.
                    </p>
                    <button
                        onClick={() => navigate(`/checkout/${offer.id}`)}
                        className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-green-500/30 transition-all"
                    >
                        Ir para Checkout Seguro
                    </button>
                </div>
            ) : (
                <>
                    {/* Messages Area */}
                    <div className="flex-grow bg-slate-50 dark:bg-[#0f0f13] overflow-y-auto p-4 space-y-4">
                        {messages.map(msg => {
                            const isMe = msg.senderId === (user?.id || 'me');
                            const isSystem = msg.senderId === 'system';

                            if (isSystem) {
                                return (
                                    <div key={msg.id} className="flex justify-center my-4">
                                        <span className="bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 text-xs px-3 py-1 rounded-full font-medium">
                                            {msg.text}
                                        </span>
                                    </div>
                                );
                            }

                            return (
                                <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`max-w-[80%] p-3 rounded-2xl ${msg.blocked
                                            ? 'bg-red-100 text-red-800 border border-red-200'
                                            : isMe
                                                ? 'bg-primary text-white rounded-br-none'
                                                : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-bl-none'
                                        }`}>
                                        {msg.blocked ? (
                                            <div className="flex items-center gap-2">
                                                <ShieldAlert className="h-4 w-4" />
                                                <span className="italic text-sm">{msg.text}</span>
                                            </div>
                                        ) : (
                                            <p>{msg.text}</p>
                                        )}
                                    </div>
                                </div>
                            )
                        })}
                    </div>

                    {/* Input Area */}
                    <div className="bg-white dark:bg-slate-800 p-4 border-t border-slate-200 dark:border-slate-700">
                        {showBlockAlert && (
                            <div className="mb-3 p-3 bg-red-50 text-red-700 text-sm rounded-lg flex items-center gap-2 border border-red-200 animate-pulse">
                                <AlertTriangle className="h-4 w-4" />
                                Proibido enviar contatos antes do pagamento. Sua mensagem foi bloqueada.
                            </div>
                        )}
                        <div className="flex gap-2">
                            <input
                                type="text"
                                value={inputText}
                                onChange={e => setInputText(e.target.value)}
                                onKeyPress={e => e.key === 'Enter' && handleSend()}
                                placeholder="Digite sua mensagem..."
                                className="flex-grow px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 dark:bg-slate-700 focus:ring-2 focus:ring-primary outline-none"
                            />
                            <button
                                onClick={handleSend}
                                className="bg-primary hover:bg-primary-hover text-white p-3 rounded-xl transition-colors"
                            >
                                <Send className="h-6 w-6" />
                            </button>
                        </div>
                        <p className="text-xs text-center text-slate-400 mt-2">
                            Ambiente monitorado. Tentativas de bypass resultarão em banimento.
                        </p>
                    </div>
                </>
            )}
        </div>
    );
};

export default ChatView;
