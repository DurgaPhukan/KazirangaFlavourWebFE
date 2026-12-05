import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { BadgeCheck, MessageCircle, Pencil, Star, ThumbsUp, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { catalogApi } from '@/api/services';
import { useAuth } from '@/hooks';
import { formatDate, getErrorMessage } from '@/lib/format';
import { cn } from '@/lib/utils';
import type { ApiReview } from '@/types/api';

export const Stars = ({ value, className = 'h-4 w-4' }: { value: number; className?: string }) => (
  <span className="inline-flex" aria-label={`${value.toFixed(1)} out of 5`}>
    {[1, 2, 3, 4, 5].map((n) => <Star key={n} className={cn(className, n <= Math.round(value) ? 'fill-gold text-gold' : 'text-border')} />)}
  </span>
);

function StarPicker({ value, onChange }: { value: number; onChange: (n: number) => void }) {
  const [hover, setHover] = useState(0);
  const labels = ['', 'Poor', 'Fair', 'Good', 'Very good', 'Excellent'];
  return (
    <div className="flex items-center gap-3">
      <div className="flex" onMouseLeave={() => setHover(0)} role="radiogroup" aria-label="Your rating">
        {[1, 2, 3, 4, 5].map((n) => (
          <button key={n} type="button" role="radio" aria-checked={value === n} aria-label={`${n} star${n > 1 ? 's' : ''}`} onClick={() => onChange(n)} onMouseEnter={() => setHover(n)}
            className="grid h-11 w-10 place-items-center sm:h-10 sm:w-9">
            <Star className={cn('h-8 w-8 transition sm:h-7 sm:w-7', n <= (hover || value) ? 'fill-gold text-gold' : 'text-border')} />
          </button>
        ))}
      </div>
      <span className="text-sm font-medium text-muted-foreground">{labels[hover || value]}</span>
    </div>
  );
}

const fieldCls = 'w-full rounded-lg border border-input bg-card px-3 py-2.5 text-sm outline-none transition focus:ring-2 focus:ring-ring/30';

function ReviewForm({ productId, existing, onDone }: { productId: string; existing?: ApiReview; onDone: () => void }) {
  const qc = useQueryClient();
  const [rating, setRating] = useState(existing?.rating ?? 0);
  const [title, setTitle] = useState(existing?.title ?? '');
  const [comment, setComment] = useState(existing?.comment ?? '');
  const save = useMutation({
    mutationFn: () => existing ? catalogApi.updateReview(existing._id, { rating, title, comment }) : catalogApi.addReview(productId, { rating, title: title || undefined, comment }),
    onSuccess: () => {
      toast.success(existing ? 'Review updated' : 'Thanks for your feedback!');
      qc.invalidateQueries({ queryKey: ['reviews', productId] });
      qc.invalidateQueries({ queryKey: ['product', productId] });
      onDone();
    },
    onError: (e) => toast.error(getErrorMessage(e, 'Could not save your review')),
  });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rating) return toast.error('Please choose a star rating');
    if (comment.trim().length < 3) return toast.error('Please write a few words about the product');
    save.mutate();
  };
  return (
    <form onSubmit={submit} className="space-y-4 rounded-2xl border border-border bg-card p-4 sm:p-6">
      <h3 className="font-display text-xl font-semibold">{existing ? 'Edit your review' : 'Share your feedback'}</h3>
      <StarPicker value={rating} onChange={setRating} />
      <input value={title} onChange={(e) => setTitle(e.target.value)} maxLength={120} placeholder="Headline (optional)" className={cn(fieldCls, 'h-11')} />
      <div>
        <textarea value={comment} onChange={(e) => setComment(e.target.value)} maxLength={2000} rows={4} placeholder="What did you like or dislike? How was the taste, packaging, freshness?" className={fieldCls} />
        <p className="mt-1 text-right text-xs text-muted-foreground">{comment.length}/2000</p>
      </div>
      <div className="flex flex-wrap gap-2">
        <button disabled={save.isPending} className="h-11 rounded-lg bg-primary px-6 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:opacity-60">{save.isPending ? 'Saving…' : existing ? 'Save changes' : 'Post review'}</button>
        {existing && <button type="button" onClick={onDone} className="h-11 rounded-lg px-4 text-sm font-medium hover:bg-muted">Cancel</button>}
      </div>
    </form>
  );
}

function Comments({ review, productId }: { review: ApiReview; productId: string }) {
  const { isAuthenticated } = useAuth();
  const loc = useLocation();
  const qc = useQueryClient();
  const [text, setText] = useState('');
  const key = ['review-comments', review._id];
  const { data, isLoading } = useQuery({ queryKey: key, queryFn: () => catalogApi.comments(review._id) });
  const refresh = () => { qc.invalidateQueries({ queryKey: key }); qc.invalidateQueries({ queryKey: ['reviews', productId] }); };
  const add = useMutation({ mutationFn: () => catalogApi.addComment(review._id, text.trim()), onSuccess: () => { setText(''); refresh(); }, onError: (e) => toast.error(getErrorMessage(e, 'Could not post comment')) });
  const del = useMutation({ mutationFn: (id: string) => catalogApi.deleteComment(id), onSuccess: refresh, onError: (e) => toast.error(getErrorMessage(e)) });

  return (
    <div className="mt-4 space-y-3 border-t border-border pt-4">
      {isLoading ? <div className="h-10 animate-pulse rounded-lg bg-muted" /> : data?.length ? data.map((c) => (
        <div key={c._id} className="flex gap-3">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-muted text-xs font-bold">{c.user.firstName?.[0]?.toUpperCase()}</span>
          <div className="min-w-0 flex-1 rounded-xl bg-muted/60 px-3 py-2">
            <p className="flex flex-wrap items-center gap-x-2 text-xs"><b className="text-sm">{c.user.firstName} {c.user.lastName?.[0] ? `${c.user.lastName[0]}.` : ''}</b>
              {c.user.role && c.user.role !== 'customer' && <span className="rounded-full bg-primary/10 px-1.5 py-0.5 text-[10px] font-bold uppercase text-primary">{c.user.role === 'vendor' ? 'Seller' : 'Staff'}</span>}
              <span className="text-muted-foreground">{formatDate(c.createdAt)}</span></p>
            <p className="mt-0.5 whitespace-pre-line break-words text-sm">{c.text}</p>
            {c.canDelete && <button onClick={() => confirm('Delete this comment?') && del.mutate(c._id)} className="mt-1 text-xs font-medium text-muted-foreground hover:text-destructive">Delete</button>}
          </div>
        </div>
      )) : <p className="text-sm text-muted-foreground">No comments yet.</p>}
      {isAuthenticated ? (
        <form onSubmit={(e) => { e.preventDefault(); if (text.trim()) add.mutate(); }} className="flex gap-2">
          <input value={text} onChange={(e) => setText(e.target.value)} maxLength={1000} placeholder="Add a comment…" aria-label="Add a comment" className={cn(fieldCls, 'h-10 flex-1 rounded-full px-4')} />
          <button disabled={!text.trim() || add.isPending} className="h-10 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground disabled:opacity-50">Post</button>
        </form>
      ) : <p className="text-sm"><Link to={`/login?next=${encodeURIComponent(loc.pathname)}`} className="font-semibold text-primary underline">Sign in</Link> to join the conversation.</p>}
    </div>
  );
}

function ReviewCard({ review, productId, onEdit }: { review: ApiReview; productId: string; onEdit: () => void }) {
  const { isAuthenticated } = useAuth();
  const loc = useLocation();
  const navigate = useNavigate();
  const qc = useQueryClient();
  const [showComments, setShowComments] = useState(false);
  const u = typeof review.userId === 'object' ? review.userId : undefined;
  const name = u?.firstName ? `${u.firstName} ${u.lastName?.[0] ? u.lastName[0] + '.' : ''}` : 'Customer';
  const invalidate = () => qc.invalidateQueries({ queryKey: ['reviews', productId] });
  const like = useMutation({ mutationFn: () => catalogApi.likeReview(review._id), onSuccess: invalidate, onError: (e) => toast.error(getErrorMessage(e)) });
  const del = useMutation({
    mutationFn: () => catalogApi.deleteReview(review._id),
    onSuccess: () => { toast.success('Review deleted'); invalidate(); qc.invalidateQueries({ queryKey: ['product', productId] }); },
    onError: (e) => toast.error(getErrorMessage(e)),
  });
  const onLike = () => {
    if (!isAuthenticated) { toast('Sign in to like reviews'); navigate(`/login?next=${encodeURIComponent(loc.pathname)}`); return; }
    like.mutate();
  };

  return (
    <article className={cn('rounded-2xl border bg-card p-4 sm:p-5', review.isMine ? 'border-primary/40' : 'border-border')}>
      <header className="flex items-start gap-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary/10 font-bold text-primary">{name[0]?.toUpperCase()}</span>
        <div className="min-w-0 flex-1">
          <p className="flex flex-wrap items-center gap-x-2 text-sm font-semibold">{name}{review.isMine && <span className="rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold uppercase text-primary-foreground">You</span>}
            {review.isVerifiedPurchase && <span className="inline-flex items-center gap-1 text-xs font-medium text-success"><BadgeCheck className="h-3.5 w-3.5" />Verified purchase</span>}</p>
          <p className="mt-0.5 flex items-center gap-2 text-xs text-muted-foreground"><Stars value={review.rating} className="h-3.5 w-3.5" />{formatDate(review.createdAt)}</p>
        </div>
      </header>
      {review.title && <h3 className="mt-3 font-display text-lg font-semibold leading-snug">{review.title}</h3>}
      <p className={cn('whitespace-pre-line break-words text-sm leading-relaxed text-muted-foreground', review.title ? 'mt-1' : 'mt-3')}>{review.comment}</p>
      <footer className="mt-4 flex flex-wrap items-center gap-2">
        <button onClick={onLike} aria-pressed={review.likedByMe} className={cn('inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-sm font-medium transition', review.likedByMe ? 'border-primary bg-primary/10 text-primary' : 'border-border hover:bg-muted')}>
          <ThumbsUp className={cn('h-4 w-4', review.likedByMe && 'fill-primary')} />Helpful{!!review.likeCount && <span>· {review.likeCount}</span>}
        </button>
        <button onClick={() => setShowComments(!showComments)} aria-expanded={showComments} className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border px-3.5 text-sm font-medium transition hover:bg-muted">
          <MessageCircle className="h-4 w-4" />{review.commentCount ? `${review.commentCount} comment${review.commentCount > 1 ? 's' : ''}` : 'Comment'}
        </button>
        {review.isMine && (
          <span className="ml-auto flex gap-1">
            <button onClick={onEdit} aria-label="Edit review" className="grid h-9 w-9 place-items-center rounded-full hover:bg-muted"><Pencil className="h-4 w-4" /></button>
            <button onClick={() => confirm('Delete your review?') && del.mutate()} aria-label="Delete review" className="grid h-9 w-9 place-items-center rounded-full text-destructive hover:bg-destructive/10"><Trash2 className="h-4 w-4" /></button>
          </span>
        )}
      </footer>
      {showComments && <Comments review={review} productId={productId} />}
    </article>
  );
}

export default function ProductReviews({ productId }: { productId: string }) {
  const { isAuthenticated, user } = useAuth();
  const loc = useLocation();
  const [sort, setSort] = useState('recent');
  const [editing, setEditing] = useState(false);
  const [writing, setWriting] = useState(false);

  const q = useInfiniteQuery({
    queryKey: ['reviews', productId, sort, isAuthenticated],
    queryFn: ({ pageParam }) => catalogApi.reviews(productId, { page: pageParam, limit: 6, sort }),
    initialPageParam: 1,
    getNextPageParam: (last) => (last.pagination.page < last.pagination.totalPages ? last.pagination.page + 1 : undefined),
    enabled: !!productId,
  });
  const first = q.data?.pages[0];
  const reviews = q.data?.pages.flatMap((p) => p.reviews) ?? [];
  const summary = first?.summary;
  const mine = first?.myReview;
  const isStaff = user?.role === 'vendor' || user?.role === 'admin';

  return (
    <section className="mt-16 sm:mt-20" id="reviews">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <h2 className="text-2xl font-semibold sm:text-3xl">Ratings & reviews</h2>
        {!!reviews.length && (
          <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort reviews" className="h-10 rounded-lg border border-border bg-card px-3 text-sm outline-none focus:ring-2 focus:ring-ring/30">
            <option value="recent">Most recent</option><option value="top">Highest rated</option><option value="low">Lowest rated</option>
          </select>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-[340px_1fr] lg:gap-10">
        <aside className="space-y-4 lg:sticky lg:top-32 lg:self-start">
          <div className="rounded-2xl border border-border bg-card p-5">
            {summary?.count ? (
              <div className="flex items-center gap-5">
                <div className="text-center"><p className="font-display text-5xl font-semibold leading-none">{summary.average.toFixed(1)}</p><Stars value={summary.average} className="mt-2 h-4 w-4" /><p className="mt-1 text-xs text-muted-foreground">{summary.count} rating{summary.count > 1 ? 's' : ''}</p></div>
                <ul className="min-w-0 flex-1 space-y-1.5">
                  {[5, 4, 3, 2, 1].map((n) => {
                    const c = first?.ratingBreakdown[n] ?? 0;
                    return <li key={n} className="flex items-center gap-2 text-xs"><span className="w-3 font-medium">{n}</span><span className="h-2 flex-1 overflow-hidden rounded-full bg-muted"><span className="block h-full rounded-full bg-gold" style={{ width: `${(c / summary.count) * 100}%` }} /></span><span className="w-5 text-right text-muted-foreground">{c}</span></li>;
                  })}
                </ul>
              </div>
            ) : <p className="text-sm text-muted-foreground">No ratings yet — be the first to share your experience.</p>}
          </div>

          {!isAuthenticated ? (
            <div className="rounded-2xl border border-dashed border-border p-5 text-center text-sm"><p className="text-muted-foreground">Tried this product?</p><Link to={`/login?next=${encodeURIComponent(loc.pathname)}`} className="mt-3 inline-flex h-11 items-center rounded-lg bg-primary px-6 font-semibold text-primary-foreground">Sign in to write a review</Link></div>
          ) : mine || isStaff ? null : !writing ? (
            <button onClick={() => setWriting(true)} className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-primary font-semibold text-primary-foreground transition hover:bg-primary/90"><Pencil className="h-4 w-4" />Write a review</button>
          ) : null}
        </aside>

        <div className="min-w-0 space-y-4">
          {writing && !mine && isAuthenticated && <ReviewForm productId={productId} onDone={() => setWriting(false)} />}
          {editing && mine && <ReviewForm productId={productId} existing={mine} onDone={() => setEditing(false)} />}
          {q.isLoading ? Array.from({ length: 2 }, (_, i) => <div key={i} className="h-36 animate-pulse rounded-2xl bg-muted" />)
            : q.isError ? <p className="rounded-2xl border border-dashed border-border p-8 text-center text-muted-foreground">Couldn’t load reviews. <button onClick={() => q.refetch()} className="font-semibold text-primary underline">Retry</button></p>
            : reviews.length === 0 ? <p className="rounded-2xl border border-dashed border-border p-8 text-center text-muted-foreground">No reviews yet. Tried it? Tell others what you think.</p>
            : reviews.filter((r) => !(editing && r._id === mine?._id)).map((r) => <ReviewCard key={r._id} review={r} productId={productId} onEdit={() => { setEditing(true); window.scrollTo({ top: document.getElementById('reviews')!.offsetTop - 100, behavior: 'smooth' }); }} />)}
          {q.hasNextPage && <button onClick={() => q.fetchNextPage()} disabled={q.isFetchingNextPage} className="h-11 w-full rounded-lg border border-border font-semibold transition hover:bg-muted disabled:opacity-60">{q.isFetchingNextPage ? 'Loading…' : 'Show more reviews'}</button>}
        </div>
      </div>
    </section>
  );
}
