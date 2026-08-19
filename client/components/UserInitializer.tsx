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
        // Get token from localStorage
        const token = localStorage.getItem('token')
        
        // If no token, don't make the API call
        if (!token) return

        const res = await fetch(API_ENDPOINTS.GET_CURRENT_USER, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        })

        if (!res.ok) {
          // If unauthorized, clear token
          if (res.status === 401) {
            localStorage.removeItem('token')
            localStorage.removeItem('user')
          }
          return
        }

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