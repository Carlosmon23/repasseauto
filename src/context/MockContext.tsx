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
}

const MockContext = createContext<MockContextType | undefined>(undefined);

export const MockProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [cars, setCars] = useState<Car[]>([]);
    const [offers, setOffers] = useState<Offer[]>([]);

    // Initial Mock Data
    useEffect(() => {
        // Add some dummy cars if empty
        if (cars.length === 0) {
            setCars([
                {
                    id: '1',
                    ownerId: 'seller1',
                    plate: 'ABC-1234',
                    model: 'Jeep Compass Longitude',
                    year: 2022,
                    km: 45000,
                    price: 110000,
                    status: 'active',
                    photos: ['https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=400&q=80'],
                    checklist: ['Sem avarias', 'Pneus novos'],
                    createdAt: new Date().toISOString()
                },
                {
                    id: '2',
                    ownerId: 'seller1',
                    plate: 'XYZ-9876',
                    model: 'Honda Civic Touring',
                    year: 2021,
                    km: 32000,
                    price: 135000,
                    status: 'active',
                    photos: ['https://images.unsplash.com/photo-1606611013016-969c19ba27bb?auto=format&fit=crop&w=400&q=80'],
                    checklist: ['Risco porta direita'],
                    createdAt: new Date().toISOString()
                }
            ]);
            setOffers([
                {
                    id: '101',
                    carId: '1',
                    dealerId: 'dealer1',
                    dealerName: 'AutoPrime Motors',
                    amount: 105000,
                    status: 'pending',
                    createdAt: new Date().toISOString()
                },
                {
                    id: '102',
                    carId: '1',
                    dealerId: 'dealer2',
                    dealerName: 'Carros & Cia',
                    amount: 108000,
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
        <MockContext.Provider value={{ user, cars, offers, login, logout, addCar, addOffer, acceptOffer, getCarOffers }}>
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
