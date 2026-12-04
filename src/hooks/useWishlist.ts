import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { userApi } from '@/api/services';
import { useAuth } from './useStore';
import { useNavigate } from 'react-router-dom';
import { getErrorMessage } from '@/lib/format';

export const useWishlist = () => {
  const { isAuthenticated } = useAuth();
  const qc = useQueryClient();
  const navigate = useNavigate();
  const { data = [] } = useQuery({ queryKey: ['wishlist'], queryFn: userApi.wishlist, enabled: isAuthenticated });
  const refresh = () => qc.invalidateQueries({ queryKey: ['wishlist'] });

  const add = useMutation({ mutationFn: userApi.addWishlist, onSuccess: () => { refresh(); toast.success('Saved to wishlist'); }, onError: (e) => toast.error(getErrorMessage(e)) });
  const remove = useMutation({ mutationFn: userApi.removeWishlist, onSuccess: () => { refresh(); toast('Removed from wishlist'); }, onError: (e) => toast.error(getErrorMessage(e)) });

  const itemFor = (productId: string) => data.find((w) => w.productId?._id === productId);
  const toggle = (productId: string) => {
    if (!isAuthenticated) { toast('Sign in to save favourites'); navigate('/login'); return; }
    const item = itemFor(productId);
    if (item) remove.mutate(item._id); else add.mutate(productId);
  };
  return { items: data, isWishlisted: (id: string) => !!itemFor(id), toggle };
};
