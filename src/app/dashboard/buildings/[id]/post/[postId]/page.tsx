'use client'
import { Iposts } from '@/interfaces/interface';
import { getPostById } from '@/services/comunity/getPostById';
import { useParams } from 'next/navigation';
import React, { useEffect, useState } from 'react'

const page = () => {
  const params = useParams();
  const id = params?.id as string;
  const postId = params?.postId as string;
  const [post, setPost] = useState<Iposts | null>(null);

  useEffect(() => {
        const fetchPost = async () => {
          if(typeof id === 'string' && typeof postId === 'string'){
            try {
                const data = await getPostById(postId, id);
                setPost(data);
            } catch (err) {
                console.error("Error loading post:", err);
            }
          }
        };
        fetchPost();
    }, [id, postId]);

  if (!post) return <p>Loading...</p>;

  return (
    //გასტილვა არ ხერხდება
    <div className="p-8">
      <h1 className="text-3xl font-bold">{post.title}</h1>
      <p className="mt-4 text-gray-700">{post.content}</p>
    </div>
  )
}

export default page