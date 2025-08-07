import { supabase } from '../config/supabase';
import { Favorite } from '../types';

export class FavoriteService {
  static async getUserFavorites(userId: string): Promise<Favorite[]> {
    try {
      const { data, error } = await supabase
        .from('favorites')
        .select(`
          *,
          product:products(
            *,
            category:categories(*)
          )
        `)
        .eq('user_id', userId);

      if (error) {
        throw new Error(`Error fetching favorites: ${error.message}`);
      }

      return data || [];
    } catch (error) {
      throw new Error(`Failed to fetch favorites: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  static async addToFavorites(userId: string, productId: string): Promise<Favorite> {
    try {
      const { data, error } = await supabase
        .from('favorites')
        .insert([{ user_id: userId, product_id: productId }])
        .select(`
          *,
          product:products(
            *,
            category:categories(*)
          )
        `)
        .single();

      if (error) {
        throw new Error(`Error adding to favorites: ${error.message}`);
      }

      return data;
    } catch (error) {
      throw new Error(`Failed to add to favorites: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  static async removeFromFavorites(userId: string, productId: string): Promise<void> {
    try {
      const { error } = await supabase
        .from('favorites')
        .delete()
        .eq('user_id', userId)
        .eq('product_id', productId);

      if (error) {
        throw new Error(`Error removing from favorites: ${error.message}`);
      }
    } catch (error) {
      throw new Error(`Failed to remove from favorites: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  static async isFavorite(userId: string, productId: string): Promise<boolean> {
    try {
      const { data, error } = await supabase
        .from('favorites')
        .select('id')
        .eq('user_id', userId)
        .eq('product_id', productId)
        .single();

      if (error && error.code !== 'PGRST116') {
        throw new Error(`Error checking favorite status: ${error.message}`);
      }

      return !!data;
    } catch (error) {
      // If not found, return false
      if (error instanceof Error && error.message.includes('PGRST116')) {
        return false;
      }
      throw new Error(`Failed to check favorite status: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }
}
