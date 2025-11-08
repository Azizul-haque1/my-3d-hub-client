import axios from 'axios';
import React, { use, useEffect, useState } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { ModelCard } from '../../components/ModelCard';

const MyDownloads = () => {
    const { user } = use(AuthContext);
    const [models, setModels] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetch(`https://my-3d-server.vercel.app/my-downloads?email=${user.email}`, {
            headers: {
                authorization: `Bearer ${user.accessToken}`
            }
        })
            .then(res => res.json())
            .then(data => {
                console.log(data);
                setModels(data)
                setLoading(false)
            })
    }, [user])
    if (loading) {
        return <h1>Loadig........</h1>
    }
    return (
        <div>
            <h1 className='text-2xl text-center py-10 font-bold'>My Models</h1>
            <div className="grid grid-cols-3 lg:grid-cols-4 gap-3">
                {models.map(model => <ModelCard key={model._id} model={model} />)}
            </div>
        </div>
    );
};

export default MyDownloads;