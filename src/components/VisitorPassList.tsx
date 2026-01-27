'use client'
import { getAllVisitorPasses } from '@/services/access/getAllVisitorPasses';
import { revokeVisitorPass } from '@/services/access/revokePass';
import React, { useEffect, useState } from 'react'

const VisitorPassList = ({ buildingId }: { buildingId: string }) => {
    const [passes, setPasses] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPasses = async () => {
            try {
                const data = await getAllVisitorPasses(buildingId);
                setPasses(data.visitorPasses || []);
            } catch (err) {
            } finally {
                setLoading(false);
            }
        };
        fetchPasses();
    }, [buildingId]);

    const handleRevoke = async (id: string) => {
    if (!confirm("Are you sure you want to revoke this pass?")) return;
    
    try {
        await revokeVisitorPass(id, buildingId);
        setPasses(prev => prev.map(p => 
            p.id === id ? { ...p, status: 'revoked' } : p
        ));
    } catch (err: any) {
        alert(err.message);
    }
};

    if (loading) return <p className="text-white">Loading passes...</p>;

    return (
        <div className="z-50 w-full relative overflow-y-auto max-h-125 pr-2">
            <div className='flex flex-col gap-4'>
                {passes.map((pass) => (
                    <div key={pass.id} className="bg-white p-4 rounded-xl flex justify-between items-center shadow-lg transition-all hover:scale-[1.01]">
                        <div className="flex flex-col gap-1">
                            <p className="font-bold text-black text-lg">{pass.visitorName}</p>
                            <p className="text-xs text-gray-500">
                                Valid: {new Date(pass.validFrom).toLocaleDateString()}
                            </p>
                            <div className={`w-fit px-2 py-0.5 rounded text-[10px] font-bold ${
                                pass.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                            }`}>
                                {pass.status.toUpperCase()}
                            </div>
                        </div>

                        {pass.status === 'active' && (
                            <button 
                                onClick={() => handleRevoke(pass.id)}
                                className="bg-red-500 hover:bg-red-600 text-white text-xs px-4 py-2 rounded-lg font-semibold transition-colors"
                            >
                                Revoke
                            </button>
                        )}
                    </div>
                ))}
                
                {passes.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-20 text-white">
                        <p className="text-4xl font-bold opacity-50">No passes found</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default VisitorPassList;