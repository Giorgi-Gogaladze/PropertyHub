'use client'
import React, { SetStateAction, useState } from 'react'
import Input from './ui/input/Input'
import Image from 'next/image'
import Button from './ui/button/Button'
import { ICreatePost } from '@/interfaces/interface'
import { createPost } from '@/services/buildigns/createPost'

type Params = {
    buildingId: string;
    setIsPostModalOpen: React.Dispatch<SetStateAction<boolean>>
}

const CreatePostModal:React.FC<Params> = ({buildingId, setIsPostModalOpen}) => {
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<any>();
    const [postData, setPostData] = useState<ICreatePost>({
        title: '',
        content: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const {name, value} = e.target;
        setPostData((prev) => ({...prev, [name]: value}))
    }
    const handleSubmit = async() => {
        try {
            if(postData.title && postData.content){
                setIsLoading(true);
                await createPost(postData.title, postData.content, buildingId);
                alert('post created successfully');
                setIsPostModalOpen((prev) => !prev)
            }
        } catch (error) {
            setError(error || 'failed to create post')
        } finally {setIsLoading(false)}
    }

  return (
    <div 
    onClick={() => setIsPostModalOpen(prev => !prev)}
    className='fixed inset-0 bg-black/40 backdrop-blur-2xl z-30 flex items-center justify-center'>
                <div
                onClick={(e) => e.stopPropagation()}
                 className='w-175 h-160 bg-white rounded-2xl relative overflow-hidden shadow-2xl'>
                    <Image
                    src='/images/dottedbg.jpg'
                    alt='image'
                    fill
                    className='object-cover' />
                    <div className='absolute inset-0 flex flex-col justify-around items-center p-10 z-50 text-white'>
                        <h1 className='text-white text-4xl'>Create Post For Building</h1>
                        <Input
                        name='title'
                        onChange={handleChange}
                        value={postData.title}
                        blackText={true}
                        placeholder='Post Title . . .' 
                        />
                        <textarea
                        onChange={(e) => setPostData({ ...postData, content: e.target.value})}
                        name='content'
                        value={postData.content}
                        placeholder='Post Content . . .'
                        className='bg-white border border-gray-200 text-xl rounded-xl w-full min-h-10 text-(--dark-gray-text) p-3' />
                        <Button
                        isLoading={isLoading}
                        width={300}
                        title='Create Post'
                        onClick={handleSubmit}
                        loadingTitle='Creating Post...' />
                    </div>
                </div>
            </div>
  )
}

export default CreatePostModal