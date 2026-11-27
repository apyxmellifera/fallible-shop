// src/features/user-account/hooks/useUserAddresses.ts

import { useState, useEffect } from 'react'
import toast from 'react-hot-toast'
import { USER_ACCOUNT_MESSAGES, USER_ACCOUNT_STORAGE_KEYS } from '../constants'
import type { Address } from '../types'

export const useUserAddresses = () => {
  const [addresses, setAddresses] = useState<Address[]>([])
  const [isLoading, setIsLoading] = useState(false)

  // Load addresses on mount
  useEffect(() => {
    loadAddresses()
  }, [])

  // Load from localStorage
  const loadAddresses = () => {
    try {
      const saved = localStorage.getItem(USER_ACCOUNT_STORAGE_KEYS.USER_ADDRESSES)
      if (saved) {
        setAddresses(JSON.parse(saved))
      }
    } catch (error) {
      console.error('Failed to load addresses:', error)
    }
  }

  // Save addresses to localStorage
  const saveAddresses = (updatedAddresses: Address[]) => {
    localStorage.setItem(
      USER_ACCOUNT_STORAGE_KEYS.USER_ADDRESSES,
      JSON.stringify(updatedAddresses)
    )
    setAddresses(updatedAddresses)
  }

  // Add address and refresh automatically
  const addAddress = async (address: Address) => {
    setIsLoading(true)
    try {
      const updated = [...addresses, address]
      saveAddresses(updated)  //  Handles refresh internally
      toast.success(USER_ACCOUNT_MESSAGES.ADDRESS_ADDED)
    } catch {
      toast.error('Failed to add address')
    } finally {
      setIsLoading(false)
    }
  }

  //  Edit address and refresh automatically
  const editAddress = async (address: Address) => {
    setIsLoading(true)
    try {
      const updated = addresses.map((a) => (a.id === address.id ? address : a))
      saveAddresses(updated)  // Handles refresh internally
      toast.success(USER_ACCOUNT_MESSAGES.ADDRESS_UPDATED)
    } catch {
      toast.error('Failed to update address')
    } finally {
      setIsLoading(false)
    }
  }

  // Delete address and refresh automatically
  const deleteAddress = async (addressId: string | number) => {
    setIsLoading(true)
    try {
      const updated = addresses.filter((a) => a.id !== addressId)
      saveAddresses(updated)  // Handles refresh internally
      toast.success(USER_ACCOUNT_MESSAGES.ADDRESS_DELETED)
    } catch {
      toast.error('Failed to delete address')
    } finally {
      setIsLoading(false)
    }
  }

  //  Set default address and refresh automatically
  const setDefaultAddress = async (addressId: string | number) => {
    setIsLoading(true)
    try {
      const updated = addresses.map((a) => ({
        ...a,
        isDefault: a.id === addressId,
      }))
      saveAddresses(updated)  // Handles refresh internally
      toast.success(USER_ACCOUNT_MESSAGES.ADDRESS_SET_DEFAULT)
    } catch {
      toast.error('Failed to update default address')
    } finally {
      setIsLoading(false)
    }
  }

  return {
    addresses,
    isLoading,
    addAddress,
    editAddress,
    deleteAddress,
    setDefaultAddress,
  }
}
