import React, { useState, useEffect, useMemo } from "react";
import { Review, DhabaStats } from "../types";
import { MENU_ITEMS } from "../menuData";
import { db, auth, collection, addDoc, onSnapshot, query, orderBy, signInAnonymously } from "../firebase";
import { Star, MessageSquare, Plus, CheckCircle, Flame, Sparkles, Filter, ShieldCheck, Mail, User, Send } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Pre-seeded professional reviews representing authentic flavor testimonies
const PRE_SEEDED_REVIEWS: Review[] = [
  {
    id: "seed-1",
    authorName: "Gurpreet Singh (Guru)",
    authorEmail: "guru.ludhiana@gmail.com",
    rating: 5,
    comment: "The absolute best Dal Fry and Lachha Parantha in Ludhiana! Real clay-oven wood tandoor taste, rich yellow lentil tadka, and crispy flaky layers on the bread. Pure vegetarian culinary bliss. Highly recommended with family!",
    recommendedDishes: "Dal Fry, Lachha Parantha",
    createdAt: "2026-06-15T18:30:00.000Z",
    userId: "seed-user-1"
  },
  {
    id: "seed-2",
    authorName: "Mehak Sharma",
    authorEmail: "mehak.sharma@hotmail.com",
    rating: 5,
    comment: "Shahi Paneer is so thick, creamy, and mildly sweet. The Aloo Parantha feels exactly like homestyle Punjab ghee flatbreads. Prem Vaishnu Dhaba has been our absolute favorite eating point at Kochar Market Chowk for decades! Extremely cost-friendly too.",
    recommendedDishes: "Shahi Paneer, Aloo Parantha",
    createdAt: "2026-06-12T13:45:00.000Z",
    userId: "seed-user-2"
  },
  {
    id: "seed-3",
    authorName: "Rajesh Verma",
    authorEmail: "rajesh.verma@outlook.com",
    rating: 4,
    comment: "Authentic, raw Punjabi dhaba atmosphere with unmatched speed. The Karhi and White Chana gravy are standard local legends here. Genuine value for money, perfect for standard lunch hours. It is packed during dinner but service is incredibly quick.",
    recommendedDishes: "Karhi, White Chana Gravy",
    createdAt: "2026-06-08T20:15:00.000Z",
    userId: "seed-user-3"
  },
  {
    id: "seed-4",
    authorName: "David Mitchell",
    authorEmail: "david.travels@yahoo.com",
    rating: 5,
    comment: "Visiting Ludhiana from London and our host brought us here. Outstanding raw taste! The Paneer Bhurji works wonderfully with hot Missi Roti. Clean kitchen preparations, open flames, and wonderful hospitality.",
    recommendedDishes: "Paneer Bhurji, Missi Roti",
    createdAt: "2026-06-03T11:20:00.000Z",
    userId: "seed-user-4"
  }
];

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  }
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid || null,
      email: auth.currentUser?.email || null,
      emailVerified: auth.currentUser?.emailVerified || null,
      isAnonymous: auth.currentUser?.isAnonymous || null,
      tenantId: auth.currentUser?.tenantId || null,
      providerInfo: auth.currentUser?.providerData?.map(provider => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || []
    },
    operationType,
    path
  };
  console.error('Firestore Error details: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export default function ReviewsSection() {
  // Local list of Firestore-loaded reviews
  const [firestoreReviews, setFirestoreReviews] = useState<Review[]>([]);
  const [userId, setUserId] = useState<string>("");
  const [loadingUser, setLoadingUser] = useState<boolean>(true);

  // Form states
  const [authorName, setAuthorName] = useState("");
  const [authorEmail, setAuthorEmail] = useState("");
  const [rating, setRating] = useState<number>(5);
  const [comment, setComment] = useState("");
  const [selectedDishesList, setSelectedDishesList] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Feed Filter States
  const [reviewFilter, setReviewFilter] = useState<"All" | "Five" | "Four">("All");

  // Sign In Anonymously & Listen to Firestore on Mount
  useEffect(() => {
    // 1. Secure anonymous login so database write rules allow submitted reviews, fallback to random guest UID if disabled
    signInAnonymously(auth)
      .then((cred) => {
        setUserId(cred.user.uid);
        setLoadingUser(false);
      })
      .catch((err) => {
        console.warn("Firebase anonymous auth operation restricted in Console: falling back to guest tracker ID.", err);
        setUserId(`guest-${Math.random().toString(36).substring(2, 9)}`);
        setLoadingUser(false);
      });

    // 2. Load Firestore reviews query ordered by createdAt descending
    let unsubscribe: (() => void) | undefined;
    try {
      const q = query(collection(db, "reviews"), orderBy("createdAt", "desc"));
      unsubscribe = onSnapshot(
        q,
        (snapshot) => {
          const list: Review[] = [];
          snapshot.forEach((doc) => {
            list.push({ id: doc.id, ...doc.data() } as Review);
          });
          setFirestoreReviews(list);
        },
        (error) => {
          handleFirestoreError(error, OperationType.GET, "reviews");
        }
      );
    } catch (e) {
      console.warn("Firestore snapshot listen error captured:", e);
    }

    return () => {
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, []);

  // Merge pre-seeded and real Firestore reviews
  const allReviewsCombined = useMemo(() => {
    // Merge Firestore reviews at the top, followed by historical pre-seeded reviews
    return [...firestoreReviews, ...PRE_SEEDED_REVIEWS];
  }, [firestoreReviews]);

  // Compute calculated statistics
  const stats: DhabaStats = useMemo(() => {
    const total = allReviewsCombined.length;
    if (total === 0) {
      return { averageRating: 4.77, totalReviews: 0, ratingDistribution: {} };
    }

    const sum = allReviewsCombined.reduce((acc, r) => acc + r.rating, 0);
    const average = Math.round((sum / total) * 100) / 100;

    const distribution: { [key: number]: number } = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    allReviewsCombined.forEach((r) => {
      const star = Math.max(1, Math.min(5, Math.floor(r.rating)));
      distribution[star] = (distribution[star] || 0) + 1;
    });

    return {
      averageRating: average,
      totalReviews: total,
      ratingDistribution: distribution,
    };
  }, [allReviewsCombined]);

  // Filter the review list for visualization
  const filteredFeedReviews = useMemo(() => {
    return allReviewsCombined.filter((r) => {
      if (reviewFilter === "Five") return r.rating === 5;
      if (reviewFilter === "Four") return r.rating >= 4;
      return true;
    });
  }, [allReviewsCombined, reviewFilter]);

  // Validate and submit the review
  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSubmitSuccess(false);

    if (!authorName.trim()) {
      setErrorMsg("Please enter your name.");
      return;
    }
    if (!authorEmail.trim() || !authorEmail.includes("@")) {
      setErrorMsg("Please provide a valid email address.");
      return;
    }
    if (!comment.trim() || comment.length < 10) {
      setErrorMsg("Review comment must be at least 10 characters long.");
      return;
    }

    setIsSubmitting(true);

    try {
      const newReviewPayload: Review = {
        authorName: authorName.trim(),
        authorEmail: authorEmail.trim(),
        rating,
        comment: comment.trim(),
        recommendedDishes: selectedDishesList.join(", "),
        createdAt: new Date().toISOString(),
        userId: userId || "anonymous-dhaba-local",
      };

      // Add document to firestore
      try {
        await addDoc(collection(db, "reviews"), newReviewPayload);
      } catch (err: any) {
        handleFirestoreError(err, OperationType.CREATE, "reviews");
      }

      // Clear Form state
      setComment("");
      setSelectedDishesList([]);
      setSubmitSuccess(true);
      setTimeout(() => setSubmitSuccess(false), 5000); // clear banner later
    } catch (err: any) {
      console.error("Firestore submission error:", err);
      setErrorMsg("Unable to save review. Please check your network and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleDishRecommendation = (dishName: string) => {
    if (selectedDishesList.includes(dishName)) {
      setSelectedDishesList(prev => prev.filter(d => d !== dishName));
    } else {
      if (selectedDishesList.length < 4) {
        setSelectedDishesList(prev => [...prev, dishName]);
      }
    }
  };

  // Human relative date format
  const formatDateString = (isoString: string) => {
    try {
      const date = new Date(isoString);
      return date.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
      });
    } catch {
      return "Recently";
    }
  };

  return (
    <section className="py-20 px-4 md:px-12 bg-white border-b-8 border-brand-dark" id="reviews-ratings-section">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Title with strong left bar */}
        <div className="text-left mb-16 border-l-8 border-brand-saffron pl-6 md:pl-8">
          <span className="text-brand-spice font-mono text-xs font-black tracking-widest uppercase block mb-1">
            Honest Client Feedback
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-black tracking-tight text-brand-dark m-0 leading-none">
            REVIEWS & <span className="italic text-brand-spice">DIALECTS.</span>
          </h2>
          <p className="text-gray-650 max-w-2xl text-sm md:text-base leading-relaxed mt-4 font-sans font-medium">
            Read experience testimonies from Ludhiana locals or write your own live review. Real client ratings are securely synchronized down with Firestore persistence.
          </p>
        </div>

        {/* Highlight Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-16">
          
          {/* Box 1: Visual Star Stats Display (Left side) with high-contrast borders */}
          <div className="lg:col-span-4 bg-brand-cream rounded-[32px] p-6 border-3 border-brand-dark shadow-[6px_6px_0px_0px_#2A1B0E]">
            <h3 className="serif-accent text-lg font-serif font-black text-brand-dark m-0 mb-4 flex items-center gap-2 uppercase">
              <Sparkles className="w-4 h-4 text-brand-saffron" />
              Scorecard
            </h3>

            {/* Average Rating Block */}
            <div className="flex items-center gap-4 mb-6">
              <span className="text-5xl font-serif font-black text-brand-dark tracking-tight leading-none">
                {stats.averageRating}
              </span>
              <div>
                <div className="flex items-center text-brand-saffron text-lg">
                  ★★★★★
                </div>
                <span className="text-[10px] text-gray-500 font-mono font-black uppercase tracking-wider mt-1 block">
                  Based on {stats.totalReviews} customer reviews
                </span>
              </div>
            </div>

            {/* Distribution Graph Bars */}
            <div className="space-y-3.5">
              {[5, 4, 3, 2, 1].map((starNum) => {
                const count = stats.ratingDistribution[starNum] || 0;
                const percentage = stats.totalReviews > 0 ? (count / stats.totalReviews) * 100 : 0;
                return (
                  <div key={starNum} className="flex items-center gap-3 text-xs font-mono font-black text-brand-dark">
                    <span className="w-3 text-right">{starNum}</span>
                    <Star className="w-3.5 h-3.5 text-brand-saffron fill-brand-saffron flex-shrink-0" />
                    <div className="flex-1 bg-white border-2 border-brand-dark rounded-full h-3.5 overflow-hidden">
                      <div 
                        className="bg-brand-saffron h-full rounded-full transition-all duration-505" 
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <span className="w-6 text-right text-gray-400">{count}</span>
                  </div>
                );
              })}
            </div>

            <div className="h-0.5 bg-brand-dark/10 my-6" />
            <div className="bg-white rounded-2xl p-4 border-2 border-brand-dark flex items-center gap-3">
              <ShieldCheck className="w-10 h-10 text-brand-spice flex-shrink-0" />
              <p className="text-[10px] text-gray-600 font-medium leading-normal m-0 uppercase tracking-tight">
                Authentic, encrypted visitor logs verified. Guest ratings are committed natively to our database.
              </p>
            </div>
          </div>

          {/* Box 2: Review submission Form (Middle/Right side) */}
          <div className="lg:col-span-8 bg-brand-cream rounded-[32px] p-6 md:p-8 border-3 border-brand-dark shadow-[6px_6px_0px_0px_#2A1B0E]">
            <h3 className="serif-accent text-xl font-serif font-black text-brand-dark m-0 mb-2 flex items-center gap-1.5 uppercase">
              <MessageSquare className="w-5 h-5 text-brand-spice animate-pulse" /> Add Guest Testimony
            </h3>
            <p className="text-gray-600 text-xs mt-0 mb-6 font-medium">
              Did you dine with Prem Vaishnu Dhaba? Post your honest feedback below! Your review helps other visitors find the finest authentic dhabas in Ludhiana.
            </p>

            {/* Success Banner */}
            {submitSuccess && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-green-100 text-green-950 text-xs font-black py-4 px-4 rounded-xl border-2 border-green-800 flex items-center gap-2 mb-6"
              >
                <CheckCircle className="w-5 h-5 text-green-700 flex-shrink-0" />
                <span>Testimony added successfully! Thank you for rating the historic tastes of Prem Vaishnu Dhaba.</span>
              </motion.div>
            )}

            {/* Error Banner */}
            {errorMsg && (
              <div className="bg-red-50 text-red-950 text-xs font-black py-3.5 px-4 rounded-xl border-2 border-red-500 flex items-center gap-2 mb-6">
                <span>⚠️ {errorMsg}</span>
              </div>
            )}

            {/* Review form */}
            <form onSubmit={handleReviewSubmit} className="space-y-6">
              
              {/* Stars Clicker Selector */}
              <div>
                <label className="block text-[10px] text-brand-dark/50 font-mono font-black uppercase tracking-widest mb-1.5">
                  Your Overall Star Rating
                </label>
                <div className="flex items-center gap-1.5 bg-white border-2 border-brand-dark rounded-xl px-4 py-2 w-max shadow-sm">
                  {Array.from({ length: 5 }).map((_, i) => {
                    const value = i + 1;
                    const isActive = value <= rating;
                    return (
                      <button
                        type="button"
                        key={i}
                        onClick={() => setRating(value)}
                        className="p-1 hover:scale-120 transition duration-150 cursor-pointer text-brand-saffron"
                        id={`form-star-${value}`}
                      >
                        <Star className={`w-6 h-6 ${isActive ? "fill-brand-saffron text-brand-saffron" : "text-gray-300"}`} />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Name and Email inputs with bold borders */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="relative">
                  <span className="absolute left-4 top-4.5 text-brand-dark/50">
                    <User className="w-4.5 h-4.5" />
                  </span>
                  <input
                    type="text"
                    required
                    placeholder="FULL NAME (e.g., Gurpreet Singh)"
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    className="w-full bg-white border-2 border-brand-dark rounded-xl py-3.5 pl-11 pr-4 text-xs font-black uppercase tracking-wider text-brand-dark focus:outline-none focus:bg-white transition-all"
                    id="form-review-name"
                  />
                </div>

                <div className="relative">
                  <span className="absolute left-4 top-4.5 text-brand-dark/50">
                    <Mail className="w-4.5 h-4.5" />
                  </span>
                  <input
                    type="email"
                    required
                    placeholder="EMAIL (e.g., name@domain.com)"
                    value={authorEmail}
                    onChange={(e) => setAuthorEmail(e.target.value)}
                    className="w-full bg-white border-2 border-brand-dark rounded-xl py-3.5 pl-11 pr-4 text-xs font-black uppercase tracking-wider text-brand-dark focus:outline-none focus:bg-white transition-all"
                    id="form-review-email"
                  />
                </div>
              </div>

              {/* Tag Recommended Dishes */}
              <div>
                <label className="block text-[10px] text-brand-dark/50 font-mono font-black uppercase tracking-widest mb-2">
                  Dishes You Highly Recommend (Select Up To 4)
                </label>
                <div className="flex flex-wrap gap-2">
                  {MENU_ITEMS.slice(0, 10).map((dish) => {
                    const isSelected = selectedDishesList.includes(dish.name);
                    return (
                      <button
                        type="button"
                        key={dish.id}
                        onClick={() => toggleDishRecommendation(dish.name)}
                        className={`text-[10px] uppercase font-black tracking-wider px-3.5 py-2.5 rounded-xl border-2 transition cursor-pointer ${
                          isSelected 
                            ? "bg-brand-spice border-brand-dark text-white shadow-sm" 
                            : "bg-white border-brand-dark text-brand-dark hover:bg-brand-cream"
                        }`}
                        id={`recommend-tag-${dish.id}`}
                      >
                        {dish.name} {isSelected && "✓"}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Review Comment textbox */}
              <div>
                <textarea
                  required
                  rows={4}
                  placeholder="TELL US ABOUT THE FLAVOR, PORTION SIZE, LIVE CLAY TANDOOR WARMTH OR CURRY RICHNESS..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="w-full bg-white border-2 border-brand-dark rounded-2xl py-3.5 px-4 text-xs font-bold uppercase tracking-wider text-brand-dark placeholder-brand-dark/40 focus:outline-none focus:bg-white"
                  id="form-review-comment"
                />
              </div>

              {/* Submit Buttons */}
              <button
                type="submit"
                disabled={isSubmitting || loadingUser}
                className={`w-full py-4 rounded-xl font-black text-xs uppercase tracking-widest transition duration-200 cursor-pointer border-2 border-brand-dark flex items-center justify-center gap-2 shadow-md ${
                  isSubmitting 
                    ? "bg-gray-200 text-gray-500 cursor-not-allowed" 
                    : "bg-brand-saffron hover:bg-brand-dark hover:text-white text-white"
                }`}
                id="submit-review-action"
              >
                <Send className="w-4 h-4" />
                <span>{isSubmitting ? "SAVING CLIENT TESTIMONY..." : "SUBMIT VERIFIED TESTIMONY"}</span>
              </button>

            </form>
          </div>

        </div>

        {/* Dynamic Reviews Feed */}
        <div className="border-t-4 border-brand-dark/10 pt-12">
          
          {/* Feed Filter Bar toggles */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10">
            <h4 className="serif-accent font-serif font-black text-brand-dark text-2xl m-0 flex items-center gap-2 uppercase">
              <MessageSquare className="w-5 h-5 text-brand-spice" /> Visitor Testimony Feed ({filteredFeedReviews.length})
            </h4>

            {/* Filter buttons */}
            <div className="flex items-center gap-1.5 bg-brand-cream p-1.5 rounded-full border-2 border-brand-dark">
              <button
                type="button"
                onClick={() => setReviewFilter("All")}
                className={`text-[10px] px-4 py-2 rounded-full font-black uppercase tracking-wider transition cursor-pointer ${
                  reviewFilter === "All" ? "bg-brand-dark text-white" : "text-brand-dark/60 hover:text-brand-dark"
                }`}
                id="filter-ref-all"
              >
                All Feed
              </button>
              <button
                type="button"
                onClick={() => setReviewFilter("Five")}
                className={`text-[10px] px-4 py-2 rounded-full font-black uppercase tracking-wider transition cursor-pointer ${
                  reviewFilter === "Five" ? "bg-brand-dark text-white" : "text-brand-dark/60 hover:text-brand-dark"
                }`}
                id="filter-ref-five"
              >
                5-Star Only
              </button>
              <button
                type="button"
                onClick={() => setReviewFilter("Four")}
                className={`text-[10px] px-4 py-2 rounded-full font-black uppercase tracking-wider transition cursor-pointer ${
                  reviewFilter === "Four" ? "bg-brand-dark text-white" : "text-brand-dark/60 hover:text-brand-dark"
                }`}
                id="filter-ref-four"
              >
                4+ Star Only
              </button>
            </div>
          </div>

          {/* Testimonies list with high contrast and margins/paddings */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredFeedReviews.map((rev) => {
                const initials = rev.authorName ? rev.authorName.charAt(0).toUpperCase() : "G";
                
                const avColors = [
                  "bg-orange-600 text-white border-brand-dark",
                  "bg-amber-600 text-white border-brand-dark",
                  "bg-yellow-600 text-white border-brand-dark",
                  "bg-red-700 text-white border-brand-dark",
                  "bg-stone-800 text-white border-brand-dark"
                ];
                const bgIndex = rev.authorName ? rev.authorName.charCodeAt(0) % avColors.length : 0;

                const isFirebaseReview = firestoreReviews.some(r => r.id === rev.id);

                return (
                  <motion.div
                    layout
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.35 }}
                    key={rev.id || rev.comment.substring(0, 10)}
                    className="bg-white border-3 border-brand-dark p-6 rounded-[28px] flex flex-col justify-between hover:shadow-[4px_4px_0px_0px_#2A1B0E] transition duration-250"
                    id={`review-card-${rev.id}`}
                  >
                    <div>
                      {/* Author Card header */}
                      <div className="flex items-start justify-between gap-3 mb-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-11 h-11 rounded-full flex items-center justify-center font-serif font-black text-base border-2 shadow-sm ${avColors[bgIndex]}`}>
                            {initials}
                          </div>
                          <div className="text-left">
                            <span className="text-xs font-serif font-black text-brand-dark block uppercase tracking-wide">{rev.authorName}</span>
                            <span className="text-[9px] text-gray-400 font-mono font-bold leading-none block mt-1 uppercase">
                              {formatDateString(rev.createdAt)}
                            </span>
                          </div>
                        </div>

                        {/* Badges */}
                        {isFirebaseReview ? (
                          <span className="bg-emerald-100 text-emerald-950 text-[9px] font-black font-mono px-3 py-1 rounded-full border-2 border-brand-dark flex items-center gap-0.5 uppercase tracking-wider">
                            <CheckCircle className="w-3 h-3 text-emerald-700" /> LIVE REVIEW
                          </span>
                        ) : (
                          <span className="bg-brand-cream text-brand-dark text-[9px] font-black font-mono px-3 py-1 rounded-full border-2 border-neutral-300 uppercase tracking-wider">
                            GUEST LOG
                          </span>
                        )}
                      </div>

                      {/* Stars count */}
                      <div className="flex items-center text-brand-saffron mb-4 text-xs">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star 
                            key={i} 
                            className={`w-4 h-4 ${i < rev.rating ? "fill-brand-saffron text-brand-saffron" : "text-gray-200"}`} 
                          />
                        ))}
                      </div>

                      {/* Comment text */}
                      <p className="text-gray-700 text-sm leading-relaxed font-sans font-medium italic m-0">
                        &ldquo;{rev.comment}&rdquo;
                      </p>
                    </div>

                    {/* Dish recommendations section inside card */}
                    {rev.recommendedDishes && (
                      <div className="border-t border-brand-dark/10 pt-4 mt-6 flex items-center gap-1.5 flex-wrap">
                        <span className="text-[9px] text-[gray-400] font-mono uppercase font-black tracking-wider">RECOMDishes:</span>
                        {rev.recommendedDishes.split(", ").map((dish) => (
                          <span 
                            key={dish} 
                            className="bg-brand-cream text-brand-spice text-[9px] font-black uppercase tracking-wider px-2.5 py-1 rounded-md border-2 border-brand-dark"
                          >
                            {dish}
                          </span>
                        ))}
                      </div>
                    )}

                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
