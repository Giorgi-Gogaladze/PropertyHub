'use client'
import { getAllVisitorPasses } from '@/services/access/getAllvisitorPasses';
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

    if (loading) return <p className="text-white">Loading passes...</p>;

    return (
        <div className="grid gap-4 z-50 w-full relative overflow-y-scroll">
            <div className='flex justify-center'>
            {passes.map((pass) => (
                <div key={pass.id} className="bg-white p-4 rounded-xl flex justify-between items-center shadow-lg">
                    <div>
                        <p className="font-bold text-black">{pass.visitorName}</p>
                        <p className="text-xs text-gray-500">
                            Valid: {new Date(pass.validFrom).toLocaleDateString()}
                        </p>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-xs font-bold ${
                        pass.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                    }`}>
                        {pass.status.toUpperCase()}
                    </div>
                </div>
            ))}
            {passes.length === 0 && <p className="text-white font- text-6xl">No passes found.</p>}
        </div>
    </div>
    );
}

export default VisitorPassList;