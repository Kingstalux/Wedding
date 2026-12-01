import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import type { Database } from '../lib/database.types'
import { supabase } from '../lib/supabase'
import { removeMedia } from '../lib/upload'

/*
 * The gift list for the studio: the gifts the couple would love, and every
 * guest who reserved each one (several guests may choose the same gift;
 * guests only see how many did, never who).
 */

type GiftRow = Database['public']['Tables']['registry_gifts']['Row']
export type GiftInput = Pick<
  GiftRow,
  'title_en' | 'title_fr' | 'description_en' | 'description_fr' | 'category_id'
>

/** One shared category ("Kitchen" / "Cuisine"); every gift belongs to one. */
export type GiftCategory = Database['public']['Tables']['gift_categories']['Row']

export type Reservation = {
  guest_id: string
  created_at: string
  guests: { name: string; partner_name: string | null } | null
}

export type RegistryGift = GiftRow & { gift_reservations: Reservation[] }

export const registryKey = ['admin', 'registry'] as const
export const categoriesKey = ['admin', 'gift-categories'] as const

/** The categories, in the order the guests' filter shows them. */
export function useCategories() {
  return useQuery({
    queryKey: categoriesKey,
    queryFn: async () => {
      const { data, error } = await supabase
        .from('gift_categories')
        .select('*')
        .order('sort')
        .order('created_at')
      if (error) throw error
      return data
    },
  })
}

/**
 * Adds a category at the end of the list. If one with the same English name
 * already exists (whatever the case), that one is returned instead.
 */
export function useAddCategory() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async ({
      name_en,
      name_fr,
      existing,
    }: {
      name_en: string
      name_fr: string
      existing: GiftCategory[]
    }): Promise<GiftCategory> => {
      const same = existing.find((c) => sameName(c.name_en, name_en))
      if (same) return same
      const sort = existing.reduce((max, c) => Math.max(max, c.sort), 0) + 1
      const { data } = check(
        await supabase
          .from('gift_categories')
          .insert({ name_en: name_en.trim(), name_fr: name_fr.trim(), sort })
          .select()
          .single(),
      )
      return data as GiftCategory
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: categoriesKey }),
  })
}

/** "Kitchen" and " kitchen" are the same category. */
export const sameName = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase()

export function useRegistry() {
  return useQuery({
    queryKey: registryKey,
    queryFn: async () => {
      const { data, error } = await supabase
        .from('registry_gifts')
        .select('*, gift_reservations(guest_id, created_at, guests(name, partner_name))')
        .order('sort')
        .order('created_at')
      if (error) throw error
      return data as unknown as RegistryGift[]
    },
  })
}

const check = <R extends { error: unknown }>(result: R) => {
  if (result.error) throw result.error
  return result
}

function useRegistryChange<T, R = unknown>(run: (input: T) => Promise<R>) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: run,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: registryKey }),
  })
}

/** Add a gift (at the end of the list) or change one. Returns the saved row. */
export function useSaveGift() {
  return useRegistryChange(
    async ({
      id,
      sort,
      ...input
    }: GiftInput & { photo_path?: string | null; id?: string; sort?: number }) => {
      const query = id
        ? supabase.from('registry_gifts').update(input).eq('id', id)
        : supabase.from('registry_gifts').insert({ ...input, sort: sort ?? 0 })
      const { data } = check(await query.select().single())
      return data as GiftRow
    },
  )
}

/** Deletes the gift, its reservations, and its photo. */
export function useDeleteGift() {
  return useRegistryChange(async (gift: RegistryGift) => {
    check(await supabase.from('registry_gifts').delete().eq('id', gift.id))
    await removeMedia(gift.photo_path)
  })
}

/** Removes one guest's reservation of a gift. */
export function useRemoveReservation() {
  return useRegistryChange(async ({ giftId, guestId }: { giftId: string; guestId: string }) =>
    check(
      await supabase
        .from('gift_reservations')
        .delete()
        .eq('gift_id', giftId)
        .eq('guest_id', guestId),
    ),
  )
}

/** Swaps two gifts' places in the list. */
export function useSwapGifts() {
  return useRegistryChange(async ([a, b]: [RegistryGift, RegistryGift]) => {
    // Equal sort numbers (e.g. both 0) would swap to the same; use positions instead.
    const [sa, sb] = a.sort === b.sort ? [a.sort, a.sort + 1] : [a.sort, b.sort]
    check(await supabase.from('registry_gifts').update({ sort: sb }).eq('id', a.id))
    check(await supabase.from('registry_gifts').update({ sort: sa }).eq('id', b.id))
  })
}
