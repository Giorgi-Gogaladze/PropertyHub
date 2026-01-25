'use client'
import { Iposts } from '@/interfaces/interface';
import { getBuildingPosts } from '@/services/buildigns/getBuildingPosts';
import Link from 'next/link';
import React, { SetStateAction, useEffect, useState } from 'react'
import { TfiArrowCircleDown } from 'react-icons/tfi'
import Button from './ui/button/Button';
type Params = {
    buildingId: string;
    setIsPostModalOpen: React.Dispatch<SetStateAction<boolean>>;
}

const ListPosts:React.FC<Params> = ({buildingId, setIsPostModalOpen}) => {
    const[isModalOpen, setIsModalOpen] = useState<boolean>(false);
    const [posts, setPosts] = useState<Iposts[] | []>([]);


    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const data = await getBuildingPosts(buildingId, 50, 0);
                setPosts(data);
            } catch (error: any) {
                console.log('could not fetch posts', error)
            }
        }
        if (buildingId) fetchPosts();
    }, [buildingId])

  return (
    <main className='w-full h-auto'>
        <div className=' my-10 flex flex-col gap-8'>
            <div 
            className='flex justify-between '>
                <div 
                onClick={() => setIsModalOpen(prev => !prev)}
                className='flex gap-2 cursor-pointer'>
                    <h1 className=' text-(--dark-gray-text) text-4xl'>Building Posts</h1>
                    <span>
                        <TfiArrowCircleDown 
                        className={`text-4xl text-green-500 font-bold cursor-pointer ${isModalOpen ? 'transition-transform ease-in-out duration-500 rotate-180' : ' duration-500 rotate-0'}`} />
                    </span>
                </div>
                <Button
                title='Create Post'
                loadingTitle='Creating Post...'
                onClick={() => setIsPostModalOpen((prev) => !prev)} 
                />
            </div>
            {isModalOpen && (
                <div className='w-full h-auto border border-gray-200 rounded-xl p-3'>
                   {posts.length ? 
                   (<>
                   {posts.map((post) => (
                    <Link 
                    key={post?.id}
                    href={`/dashboard/buildings/${buildingId}/post/${post.id}`}>
                        <div
                        className='flex flex-col items-start justify-center'>
                            <h1>Title: {post.title}</h1>
                            <p>Content: {post.content}</p>
                        </div>
                    </Link>
                   ) )}
                   </>)
                    : 
                    (<div className='w-full  h-18 text-3xl flex items-center justify-center'>
                        <h1>No Posts For That Building</h1>
                    </div>)}
                </div>
            )}
        </div>
    </main>
  )
}

export default ListPosts