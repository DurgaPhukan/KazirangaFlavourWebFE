export interface ApiVendorRef { _id: string; shopName: string; shopLogo?: string; shopDescription?: string; rating?: number; totalReviews?: number }
export interface ApiProduct {
  _id: string;
  name: string;
  description: string;
  price: number;
  discountPrice?: number;
  discountPercent?: number;
  category: string;
  subcategory?: string;
  images: string[];
  weight?: string;
  unit?: string;
  stock: number;
  rating: number;
  reviewCount: number;
  isFeatured?: boolean;
  tags?: string[];
  vendorId?: ApiVendorRef | string;
  createdAt?: string;
}
export interface ApiCategory { _id: string; name: string; slug: string; description?: string; image?: string }
export interface Pagination { total: number; page: number; limit: number; pages: number }
export interface ApiAddress {
  id?: string; _id?: string; name?: string; phoneNumber?: string; addressLine1: string; addressLine2?: string;
  landmark?: string; city: string; state: string; postalCode: string; country?: string; isDefault?: boolean; type?: string;
}
export interface ApiUser {
  id: string; email: string; firstName: string; lastName: string; role: 'customer' | 'vendor' | 'admin';
  phoneNumber?: string; isEmailVerified?: boolean; addresses?: ApiAddress[];
}
export interface ApiOrderItem { productId: string | { _id: string; name: string; images?: string[] }; name: string; price: number; quantity: number; image?: string }
export interface ApiParcelRef { _id: string; orderId: string; status: string; parcelIndex: number; parcelCount: number; sellerName?: string; itemCount: number; finalPrice: number }
export interface ApiOrder {
  checkoutId?: string; parcelIndex?: number; parcelCount?: number; sellerName?: string; siblings?: ApiParcelRef[];
  _id: string; orderId: string; items: ApiOrderItem[]; shippingAddress: ApiAddress; paymentMethod: string;
  paymentStatus: string; status: string; totalAmount: number; finalPrice?: number; shippingCost?: number;
  taxAmount?: number; discount?: number; trackingNumber?: string; createdAt: string; deliveredAt?: string; cancelledAt?: string; courier?: string; estimatedDelivery?: string; statusHistory?: { status: string; at: string; note?: string; byRole?: string }[];
}
export interface ApiReview {
  _id: string; rating: number; title?: string; comment: string; createdAt: string; updatedAt?: string;
  userId?: { _id?: string; firstName?: string; lastName?: string } | string;
  isVerifiedPurchase?: boolean; likeCount?: number; likedByMe?: boolean; commentCount?: number; isMine?: boolean;
}
export interface ReviewComment { _id: string; reviewId: string; text: string; createdAt: string; canDelete: boolean; user: { _id: string; firstName: string; lastName?: string; role?: string } }
export interface ReviewList {
  reviews: ApiReview[]; ratingBreakdown: Record<string, number>; summary: { average: number; count: number };
  myReview: ApiReview | null; canReview: boolean; pagination: { total: number; page: number; limit: number; totalPages: number };
}
export interface WishlistItem { _id: string; productId: ApiProduct }
export type CartLine = { issue?: 'unavailable'; productId: string; name: string; image: string; price: number; originalPrice: number; quantity: number; stock: number; unit?: string };
