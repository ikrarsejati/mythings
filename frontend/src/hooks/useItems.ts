import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { itemsApi } from '../services/api'
import type { CreateItemInput, UpdateItemInput } from '../types'

export const useItems = (search?: string) => {
  return useQuery({
    queryKey: ['items', search],
    queryFn: () => itemsApi.getAll(search),
  })
}

export const useItem = (id: string) => {
  return useQuery({
    queryKey: ['items', id],
    queryFn: () => itemsApi.getById(id),
    enabled: !!id,
  })
}

export const useCreateItem = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (input: CreateItemInput) => itemsApi.create(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['items'] })
    },
  })
}

export const useUpdateItem = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateItemInput }) =>
      itemsApi.update(id, input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['items'] })
    },
  })
}

export const useDeleteItem = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => itemsApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['items'] })
    },
  })
}

export const useRecognizeImage = () => {
  return useMutation({
    mutationFn: (photo: File) => itemsApi.recognizeImage(photo),
  })
}
