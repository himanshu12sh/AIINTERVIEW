'use client'

import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { setUserData } from '@/redux/userSlice'
import { API_ENDPOINTS } from '@/utils/config'

export default function UserInitializer() {
  const dispatch = useDispatch()

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch(API_ENDPOINTS.GET_CURRENT_USER, {
          credentials: 'include',
        })

        
        if (!res.ok) return 

        const data = await res.json()
        dispatch(setUserData(data))
      } catch (error) {
        console.error('Failed to fetch user:', error)
      }
    }

    fetchUser()
  }, [dispatch])

  return null
}