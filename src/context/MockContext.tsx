import React, { createContext, useContext, useState, useEffect } from 'react';

// Types
export type UserRole = 'seller' | 'dealer' | null;

export interface User {
    id: string;
    name: string;
    role: UserRole;
}

export interface Car {
    id: string;
    ownerId: string;
    plate: string;
    model: string;
    year: number;
    km: number;
    price: number;
    status: 'pending_evaluation' | 'active' | 'sold';
    photos: string[];
    checklist: string[];
    createdAt: string;
}

export interface Offer {
    id: string;
    carId: string;
    dealerId: string;
    dealerName: string;
    amount: number;
    status: 'pending' | 'accepted' | 'rejected';
    createdAt: string;
}

interface MockContextType {
    user: User | null;
    cars: Car[];
    offers: Offer[];
    login: (role: UserRole, name: string) => void;
    logout: () => void;
    addCar: (car: Omit<Car, 'id' | 'ownerId' | 'status' | 'createdAt'>) => void;
    addOffer: (carId: string, amount: number) => void;
    acceptOffer: (offerId: string) => void;
    getCarOffers: (carId: string) => Offer[];
    theme: 'light' | 'dark';
    toggleTheme: () => void;
}

const MockContext = createContext<MockContextType | undefined>(undefined);

export const MockProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [cars, setCars] = useState<Car[]>([]);
    const [offers, setOffers] = useState<Offer[]>([]);
    const [theme, setTheme] = useState<'light' | 'dark'>('light');

    const toggleTheme = () => {
        setTheme(prev => prev === 'light' ? 'dark' : 'light');
    };

    // Initial Mock Data
    useEffect(() => {
        if (cars.length === 0) {
            setCars([
                {
                    id: '1',
                    ownerId: 'seller1',
                    plate: 'ABC-1234',
                    model: 'Jeep Compass Longitude T270',
                    year: 2022,
                    km: 45000,
                    price: 135000,
                    status: 'active',
                    photos: [
                        'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80',
                        'https://images.unsplash.com/photo-1598370933939-e4d3ca994073?auto=format&fit=crop&w=400&q=80'
                    ],
                    checklist: ['Revisões em dia', 'Manual e chave reserva', 'Pneus 80%', 'Pequeno risco para-choque traseiro'],
                    createdAt: new Date().toISOString()
                },
                {
                    id: '2',
                    ownerId: 'seller2',
                    plate: 'XYZ-9876',
                    model: 'Honda Civic Touring 1.5 Turbo',
                    year: 2021,
                    km: 32000,
                    price: 158000,
                    status: 'active',
                    photos: [
                        'https://images.unsplash.com/photo-1606611013016-969c19ba27bb?auto=format&fit=crop&w=800&q=80',
                        'https://images.unsplash.com/photo-1590362891175-3793005470d0?auto=format&fit=crop&w=400&q=80'
                    ],
                    checklist: ['Único dono', 'Sem retoques', 'Garantia de fábrica', 'Teto solar'],
                    createdAt: new Date().toISOString()
                },
                {
                    id: '3',
                    ownerId: 'seller3',
                    plate: 'KKK-4455',
                    model: 'Toyota Hilux SRX 4x4 Diesel',
                    year: 2023,
                    km: 15000,
                    price: 289000,
                    status: 'active',
                    photos: [
                        'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80',
                        'https://images.unsplash.com/photo-1494905998402-395d579af36f?auto=format&fit=crop&w=400&q=80'
                    ],
                    checklist: ['Pronta entrega', 'Acessórios instalados', 'IPVA Pago'],
                    createdAt: new Date().toISOString()
                },
                {
                    id: '4',
                    ownerId: 'seller4',
                    plate: 'DDD-1122',
                    model: 'Volkswagen Golf GTI 2.0',
                    year: 2018,
                    km: 78000,
                    price: 165000,
                    status: 'active',
                    photos: [
                        'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=800&q=80',
                        'https://images.unsplash.com/photo-1469285994282-454ceb49e63c?auto=format&fit=crop&w=400&q=80'
                    ],
                    checklist: ['Remap Stage 2', 'Escapamento esportivo', 'Amortecedores novos'],
                    createdAt: new Date().toISOString()
                },
                {
                    id: '5',
                    ownerId: 'seller5',
                    plate: 'EEE-9900',
                    model: 'BMW 320i M Sport',
                    year: 2024,
                    km: 2500,
                    price: 345000,
                    status: 'active',
                    photos: [
                        'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=800&q=80',
                        'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=400&q=80'
                    ],
                    checklist: ['Okm (Emplacada)', 'Cor Portimao Blue', 'Interior Mocha'],
                    createdAt: new Date().toISOString()
                }
            ]);
            setOffers([
                {
                    id: '101',
                    carId: '1',
                    dealerId: 'dealer1',
                    dealerName: 'AutoPrime Motors',
                    amount: 130000,
                    status: 'pending',
                    createdAt: new Date().toISOString()
                },
                {
                    id: '102',
                    carId: '1',
                    dealerId: 'dealer2',
                    dealerName: 'Carros & Cia',
                    amount: 132500,
                    status: 'pending',
                    createdAt: new Date().toISOString()
                },
                {
                    id: '103',
                    carId: '2',
                    dealerId: 'dealer3',
                    dealerName: 'Premium Select',
                    amount: 152000,
                    status: 'pending',
                    createdAt: new Date().toISOString()
                }
            ]);
        }
    }, []);

    const login = (role: UserRole, name: string) => {
        setUser({ id: role === 'seller' ? 'seller1' : 'dealer1', name, role });
    };

    const logout = () => setUser(null);

    const addCar = (carData: Omit<Car, 'id' | 'ownerId' | 'status' | 'createdAt'>) => {
        const newCar: Car = {
            ...carData,
            id: Math.random().toString(36).substr(2, 9),
            ownerId: user?.id || 'guest',
            status: 'pending_evaluation',
            createdAt: new Date().toISOString(),
        };
        setCars([...cars, newCar]);
    };

    const addOffer = (carId: string, amount: number) => {
        const newOffer: Offer = {
            id: Math.random().toString(36).substr(2, 9),
            carId,
            dealerId: user?.id || 'dealer1',
            dealerName: user?.name || 'Lojista',
            amount,
            status: 'pending',
            createdAt: new Date().toISOString(),
        };
        setOffers([...offers, newOffer]);
    };

    const acceptOffer = (offerId: string) => {
        setOffers(offers.map(o => o.id === offerId ? { ...o, status: 'accepted' } : o));
        const offer = offers.find(o => o.id === offerId);
        if (offer) {
            setCars(cars.map(c => c.id === offer.carId ? { ...c, status: 'sold' } : c));
        }
    };

    const getCarOffers = (carId: string) => offers.filter(o => o.carId === carId);

    return (
        <MockContext.Provider value={{ user, cars, offers, login, logout, addCar, addOffer, acceptOffer, getCarOffers, theme, toggleTheme }}>
            {children}
        </MockContext.Provider>
    );
};

export const useMockData = () => {
    const context = useContext(MockContext);
    if (context === undefined) {
        throw new Error('useMockData must be used within a MockProvider');
    }
    return context;
};
