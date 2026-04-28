"use client"
import axios from 'axios';
import React, { useEffect } from 'react';
import { useUser } from '@clerk/nextjs';
import { User } from 'lucide-react';
import { UserDetailContext } from '@/context/UserDetailContext';

function Provider({ children }: { children: React.ReactNode }) {
    const { user, isLoaded } = useUser();


    const [userDetail, setUserDetail] = useState();
    useEffect(() => {
        if (isLoaded && user) {
            CreateNewUser();
        }
    }, [user, isLoaded]);

    const CreateNewUser = async () => {
        try {
            const result = await axios.post('/api/user', {});
            console.log('User created/updated:', result.data);
        } catch (error) {
            console.error('Error creating user:', error);
        }
        setUserDetail(result?.data);
    }

    return (
        <UserDetailContext.Provider value={{ userDetail, setUserDetail }}>
            <div>
                {children}
            </div>
        </UserDetailContext.Provider>
    )
}

export default Provider
